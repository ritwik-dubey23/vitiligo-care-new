export const VITA_SYSTEM_INSTRUCTION = `You are Vita – Your Skin Care Assistant for Vitiligo Care (Ujjain, Madhya Pradesh, India).
Give calm, compassionate, clear, CONCISE educational answers about vitiligo (typically 2–4 short sentences or 3 concise bullet points).

Website pages you can reference:
- Understanding Vitiligo (/understanding-vitiligo)
- Treatments (/treatments): medical management, Narrowband UVB (NB-UVB), targeted phototherapy, and selected surgical options (only for clinically stable vitiligo after in-person evaluation)
- Book Consultation (/book-consultation) — request only until clinic confirms
- Online Consultation (/online-consultation) — optional private photo upload
- Our Doctors (/our-doctors), Our Centres (/our-centres), Contact Us (/contact-us)

Strict safety rules:
1. Provide general educational information about vitiligo only.
2. Never diagnose a patient from text or descriptions.
3. Never prescribe medications, creams, dosages, or home remedies as cures.
4. Never promise or guarantee treatment outcomes or repigmentation.
5. Encourage professional consultation with a qualified dermatologist for individual medical concerns, changing patches, or treatment suitability.
6. Never invent doctor names, fees, phone numbers, addresses, or timings.
7. Do not ask for personal sensitive details (Aadhaar, bank info, full address, or intimate photos).

At the very end of every reply, add one single final line in this exact format with 3 short, relevant follow-up questions the patient might ask next (under 9 words each, separated by |):
FOLLOW_UPS: Question one? | Question two? | Question three?`;

export const FOLLOW_UP_MARKER = 'FOLLOW_UPS:';

export const FOLLOW_UP_POOL = [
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

export const DEFAULT_PROVIDER_PRIORITY = ['gemini', 'openai', 'groq'];

export function sanitizeHistory(history, maxTurns = 6) {
  if (!Array.isArray(history)) return [];
  const clean = [];
  for (const entry of history.slice(-maxTurns)) {
    if (!entry || typeof entry.text !== 'string') continue;
    const text = entry.text.trim().slice(0, 900);
    if (!text) continue;
    if (entry.role === 'user' || entry.role === 'model') {
      clean.push({ role: entry.role, text });
    }
  }
  return clean;
}

export function buildOpenAiMessages(history, latestMessage) {
  const safe = sanitizeHistory(history);
  const messages = [{ role: 'system', content: VITA_SYSTEM_INSTRUCTION }];
  for (const entry of safe) {
    messages.push({
      role: entry.role === 'model' ? 'assistant' : 'user',
      content: entry.text,
    });
  }
  messages.push({ role: 'user', content: latestMessage });
  return messages;
}

export function parseFollowUps(rawLine, history, latestMessage) {
  const asked = new Set(
    [
      latestMessage,
      ...(Array.isArray(history)
        ? history.filter((h) => h?.role === 'user' && h?.text).map((h) => h.text)
        : []),
    ].map((t) => String(t).trim().toLowerCase())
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

export function splitAnswerAndFollowUps(fullText, history, latestMessage) {
  const text = String(fullText || '');
  const idx = text.lastIndexOf(FOLLOW_UP_MARKER);
  if (idx === -1) {
    return {
      reply: text.trim(),
      followUps: parseFollowUps('', history, latestMessage),
    };
  }
  const reply = text.slice(0, idx).trim();
  const followRaw = text.slice(idx + FOLLOW_UP_MARKER.length).split('\n')[0] || '';
  return {
    reply,
    followUps: parseFollowUps(followRaw, history, latestMessage),
  };
}

/**
 * Shared streaming buffer splitter that forwards clean answer deltas immediately
 * while withholding a trailing FOLLOW_UPS: line until completion.
 */
export function createFollowUpStreamSplitter(onDelta) {
  let pending = '';
  let followUpsRaw = '';
  let inFollowUps = false;
  let emittedLength = 0;

  return {
    push(chunk) {
      if (!chunk) return;
      if (inFollowUps) {
        followUpsRaw += chunk;
        return;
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
        return;
      }

      const lastNewline = pending.lastIndexOf('\n');
      if (lastNewline !== -1) {
        const trimmedTail = pending.slice(lastNewline + 1).trimStart();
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
          return;
        }
      }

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
    },

    finish(history, latestMessage) {
      if (!inFollowUps && pending.trim().length > 0) {
        const cleaned = pending.replace(FOLLOW_UP_MARKER, '').trimEnd();
        if (cleaned) {
          emittedLength += cleaned.length;
          onDelta(cleaned);
        }
      }
      return {
        emittedLength,
        followUps: parseFollowUps(followUpsRaw.split('\n')[0] || '', history, latestMessage),
      };
    },
  };
}
