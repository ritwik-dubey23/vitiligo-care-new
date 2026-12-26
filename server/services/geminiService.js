import { GoogleGenAI } from '@google/genai';

const VITA_SYSTEM_INSTRUCTION = `You are Vita – Your Skin Care Assistant for Vitiligo Care (Ujjain, Madhya Pradesh, India).
Give calm, compassionate, clear, CONCISE educational answers about vitiligo (typically 2–4 short sentences or 3 concise bullet points).

Website pages you can reference:
- Understanding Vitiligo (/understanding-vitiligo)
- Treatments (/treatments): medical management, Narrowband UVB (NB-UVB), targeted phototherapy, and selected surgical options (only for clinically stable vitiligo after in-person evaluation)
- Book Consultation (/book-consultation) — request only until clinic confirms
- Online Consultation (/online-consultation) — optional private photo upload
- Our Doctors (/our-doctors), Our Centres (/our-centres), Contact Us (/contact-us)

Strict safety rules:
1. Never diagnose, prescribe medicines/dosages/remedies as cures, or guarantee outcomes.
2. For personal concerns, changing patches, or suitability, advise consulting a qualified dermatologist.
3. Never invent doctor names, fees, phone numbers, addresses, or timings.
4. Do not ask for sensitive details (Aadhaar, bank info, full address, intimate photos).

At the very end of every reply, add one single final line in this exact format with 3 short, relevant follow-up questions the patient might ask next (under 9 words each, separated by |):
FOLLOW_UPS: Question one? | Question two? | Question three?`;

const FOLLOW_UP_POOL = [
  'Is vitiligo contagious?',
  'What treatments are discussed at Vitiligo Care?',
  'How does Narrowband UVB phototherapy work?',
  'When should I consult a dermatologist?',
  'Can I request an online consultation?',
  'How do I book an in-person consultation?',
  'What happens during a first evaluation?',
  'Are surgical options right for everyone?',
  'Does sun protection matter for vitiligo?',
];

const FOLLOW_UP_MARKER = 'FOLLOW_UPS:';

let cachedClient = null;
let cachedApiKey = null;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error(
      'Vita is currently unavailable because GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets and try again.'
    );
    err.statusCode = 503;
    err.expose = true;
    throw err;
  }
  if (cachedClient && cachedApiKey === apiKey) {
    return cachedClient;
  }
  cachedApiKey = apiKey;
  cachedClient = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  return cachedClient;
}

function buildConversationInput(history, latestMessage) {
  // Keep only the last 6 turns to minimize latency and token overhead
  const safeHistory = Array.isArray(history) ? history.slice(-6) : [];
  const turns = [];

  for (const entry of safeHistory) {
    if (!entry || typeof entry.text !== 'string') continue;
    const text = entry.text.trim().slice(0, 900);
    if (!text) continue;
    if (entry.role === 'user') {
      turns.push({ type: 'user_input', content: [{ type: 'text', text }] });
    } else if (entry.role === 'model') {
      turns.push({ type: 'model_output', content: [{ type: 'text', text }] });
    }
  }

  turns.push({ type: 'user_input', content: [{ type: 'text', text: latestMessage }] });
  return turns;
}

function parseFollowUps(rawLine, history, latestMessage) {
  const asked = new Set(
    [
      latestMessage,
      ...(Array.isArray(history)
        ? history.filter((h) => h?.role === 'user' && h?.text).map((h) => h.text)
        : []),
    ].map((t) => t.trim().toLowerCase())
  );

  const parsed = String(rawLine || '')
    .split('|')
    .map((q) => q.replace(/^[-•\d.)\s]+/, '').trim())
    .filter((q) => q.length >= 6 && q.length <= 90 && !asked.has(q.toLowerCase()));

  const unique = [];
  const seen = new Set();
  for (const q of parsed) {
    const key = q.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(q);
    }
    if (unique.length >= 3) break;
  }

  if (unique.length < 3) {
    for (const fallback of FOLLOW_UP_POOL) {
      const key = fallback.toLowerCase();
      if (!asked.has(key) && !seen.has(key)) {
        seen.add(key);
        unique.push(fallback);
      }
      if (unique.length >= 3) break;
    }
  }

  return unique;
}

function splitAnswerAndFollowUps(fullText, history, latestMessage) {
  const idx = fullText.lastIndexOf(FOLLOW_UP_MARKER);
  if (idx === -1) {
    return {
      reply: fullText.trim(),
      followUps: parseFollowUps('', history, latestMessage),
    };
  }
  const reply = fullText.slice(0, idx).trim();
  const followRaw = fullText.slice(idx + FOLLOW_UP_MARKER.length).split('\n')[0] || '';
  return {
    reply,
    followUps: parseFollowUps(followRaw, history, latestMessage),
  };
}

function normalizeGeminiError(lastError) {
  if (lastError?.expose) {
    return lastError;
  }

  const upstreamStatus = lastError?.status || lastError?.statusCode;
  const msg = String(lastError?.message || '');
  if (
    upstreamStatus === 400 ||
    upstreamStatus === 401 ||
    upstreamStatus === 403 ||
    /API_KEY_INVALID|INVALID_ARGUMENT.*key|UNAUTHENTICATED|PERMISSION_DENIED|invalid api key/i.test(
      msg
    )
  ) {
    const apiErr = new Error(
      'Unable to authenticate with the assistant service. Please check GEMINI_API_KEY in Settings > Secrets.'
    );
    apiErr.statusCode =
      upstreamStatus === 400 || upstreamStatus === 401 || upstreamStatus === 403
        ? upstreamStatus
        : 403;
    apiErr.expose = true;
    return apiErr;
  }
  if (upstreamStatus === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(msg)) {
    const quotaErr = new Error(
      'Vita is receiving too many messages right now or the API quota has been reached. Please wait a moment and try again.'
    );
    quotaErr.statusCode = 429;
    quotaErr.expose = true;
    return quotaErr;
  }
  if (upstreamStatus === 404 || /NOT_FOUND|model.*not found/i.test(msg)) {
    const modelErr = new Error(
      'The assistant model could not be reached right now. Please try again shortly.'
    );
    modelErr.statusCode = 502;
    modelErr.expose = true;
    return modelErr;
  }
  return lastError || new Error('Failed to communicate with Vita assistant.');
}

export async function generateVitaReply({ message, history }) {
  const ai = getClient();
  const input =
    Array.isArray(history) && history.length > 0
      ? buildConversationInput(history, message)
      : message;

  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input,
        system_instruction: VITA_SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'minimal',
        },
        store: false,
      });

      const rawText = interaction?.output_text?.trim();
      if (!rawText) {
        const emptyErr = new Error(
          'Vita could not generate a response right now. Please try rephrasing your question.'
        );
        emptyErr.statusCode = 502;
        emptyErr.expose = true;
        throw emptyErr;
      }

      return splitAnswerAndFollowUps(rawText, history, message);
    } catch (err) {
      lastError = err;
      const status = err?.status || err?.statusCode;
      if (attempt === 0 && !err?.expose && (!status || status >= 500 || status === 503)) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        continue;
      }
      break;
    }
  }

  throw normalizeGeminiError(lastError);
}

/**
 * Low-latency SSE streamer for Vita. Strips the trailing FOLLOW_UPS: line from
 * emitted answer deltas and yields parsed follow-up questions on completion.
 */
export async function streamVitaReply({ message, history, onDelta, isAborted }) {
  const ai = getClient();
  const input =
    Array.isArray(history) && history.length > 0
      ? buildConversationInput(history, message)
      : message;

  let pending = '';
  let followUpsRaw = '';
  let inFollowUps = false;
  let emittedLength = 0;

  try {
    const stream = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: VITA_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'minimal',
      },
      stream: true,
      store: false,
    });

    for await (const event of stream) {
      if (isAborted && isAborted()) break;
      if (event?.event_type !== 'step.delta' || event?.delta?.type !== 'text') continue;
      const chunk = event.delta.text;
      if (!chunk) continue;

      if (inFollowUps) {
        followUpsRaw += chunk;
        continue;
      }

      pending += chunk;
      const markerIdx = pending.indexOf(FOLLOW_UP_MARKER);
      if (markerIdx !== -1) {
        const beforeMarker = pending.slice(0, markerIdx).trimEnd();
        if (beforeMarker) {
          emittedLength += beforeMarker.length;
          onDelta(beforeMarker);
        }
        followUpsRaw = pending.slice(markerIdx + FOLLOW_UP_MARKER.length);
        pending = '';
        inFollowUps = true;
        continue;
      }

      // Flush everything except a possible partial FOLLOW_UPS: marker at the tail
      const lastNewline = pending.lastIndexOf('\n');
      if (lastNewline !== -1) {
        const tailAfterNl = pending.slice(lastNewline + 1);
        const trimmedTail = tailAfterNl.trimStart();
        const mightBeMarker =
          trimmedTail.length > 0 &&
          trimmedTail.length <= FOLLOW_UP_MARKER.length &&
          FOLLOW_UP_MARKER.startsWith(trimmedTail);

        if (mightBeMarker) {
          const safe = pending.slice(0, lastNewline);
          if (safe) {
            emittedLength += safe.length;
            onDelta(safe);
          }
          pending = pending.slice(lastNewline);
          continue;
        }
      }

      // Guard against partial marker without a preceding newline
      let holdBack = 0;
      const maxCheck = Math.min(pending.length, FOLLOW_UP_MARKER.length - 1);
      for (let len = maxCheck; len >= 1; len--) {
        if (FOLLOW_UP_MARKER.startsWith(pending.slice(-len))) {
          holdBack = len;
          break;
        }
      }

      const flushEnd = pending.length - holdBack;
      if (flushEnd > 0) {
        const safe = pending.slice(0, flushEnd);
        emittedLength += safe.length;
        onDelta(safe);
        pending = pending.slice(flushEnd);
      }
    }

    if (!inFollowUps && pending.trim().length > 0) {
      const cleaned = pending.replace(FOLLOW_UP_MARKER, '').trimEnd();
      if (cleaned) {
        emittedLength += cleaned.length;
        onDelta(cleaned);
      }
    }

    if (emittedLength === 0 && !isAborted?.()) {
      const emptyErr = new Error(
        'Vita could not generate a response right now. Please try rephrasing your question.'
      );
      emptyErr.statusCode = 502;
      emptyErr.expose = true;
      throw emptyErr;
    }

    return {
      followUps: parseFollowUps(followUpsRaw.split('\n')[0] || '', history, message),
    };
  } catch (err) {
    throw normalizeGeminiError(err);
  }
}
