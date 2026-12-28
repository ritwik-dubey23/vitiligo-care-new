import { GoogleGenAI } from '@google/genai';
import {
  VITA_SYSTEM_INSTRUCTION,
  sanitizeHistory,
  createFollowUpStreamSplitter,
  splitAnswerAndFollowUps,
} from '../constants.js';
import { createCategorizedError, withTimeout } from '../errorUtils.js';

let cachedClient = null;
let cachedApiKey = null;

function getApiKey() {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return '';
  return key;
}

function getClient(apiKey) {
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
  const safe = sanitizeHistory(history);
  if (safe.length === 0) return latestMessage;

  const turns = safe.map((entry) => ({
    type: entry.role === 'model' ? 'model_output' : 'user_input',
    content: [{ type: 'text', text: entry.text }],
  }));
  turns.push({ type: 'user_input', content: [{ type: 'text', text: latestMessage }] });
  return turns;
}

function isSafetyBlockError(err) {
  const msg = String(err?.message || '');
  return /SAFETY|BLOCKED_REASON_SAFETY|content policy/i.test(msg);
}

export const geminiProvider = {
  name: 'gemini',
  label: 'Google Gemini',

  isConfigured() {
    return Boolean(getApiKey());
  },

  async generate({ message, history, timeoutMs = 12000 }) {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw createCategorizedError('not_configured', 'GEMINI_API_KEY is not configured.', 503);
    }

    const ai = getClient(apiKey);
    const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
    const input = buildConversationInput(history, message);

    try {
      const interaction = await withTimeout(
        ai.interactions.create({
          model,
          input,
          system_instruction: VITA_SYSTEM_INSTRUCTION,
          generation_config: { thinking_level: 'minimal' },
          store: false,
        }),
        timeoutMs,
        'Gemini'
      );

      const rawText = interaction?.output_text?.trim();
      if (!rawText) {
        throw createCategorizedError('empty_response', 'Gemini returned empty output.', 502);
      }
      return splitAnswerAndFollowUps(rawText, history, message);
    } catch (err) {
      if (isSafetyBlockError(err)) {
        const refusal = createCategorizedError('safety_refusal', 'Safety refusal', 200);
        refusal.isSafetyRefusal = true;
        throw refusal;
      }
      throw err;
    }
  },

  async stream({ message, history, onDelta, isAborted, timeoutMs = 15000 }) {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw createCategorizedError('not_configured', 'GEMINI_API_KEY is not configured.', 503);
    }

    const ai = getClient(apiKey);
    const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
    const input = buildConversationInput(history, message);
    const splitter = createFollowUpStreamSplitter(onDelta);

    try {
      const deadline = Date.now() + timeoutMs;
      const stream = await withTimeout(
        ai.interactions.create({
          model,
          input,
          system_instruction: VITA_SYSTEM_INSTRUCTION,
          generation_config: { thinking_level: 'minimal' },
          stream: true,
          store: false,
        }),
        timeoutMs,
        'Gemini'
      );

      const iterator = stream[Symbol.asyncIterator]();
      while (true) {
        if (isAborted?.()) break;
        const remaining = deadline - Date.now();
        if (remaining <= 0) {
          throw createCategorizedError('timeout', `Gemini stream timed out after ${timeoutMs}ms`, 504);
        }
        const { value: event, done } = await withTimeout(iterator.next(), remaining, 'Gemini');
        if (done) break;
        if (event?.event_type === 'step.delta' && event?.delta?.type === 'text' && event.delta.text) {
          splitter.push(event.delta.text);
        }
      }

      const result = splitter.finish(history, message);
      if (result.emittedLength === 0 && !isAborted?.()) {
        throw createCategorizedError('empty_response', 'Gemini returned empty output.', 502);
      }
      return { followUps: result.followUps };
    } catch (err) {
      if (isSafetyBlockError(err)) {
        const refusal = createCategorizedError('safety_refusal', 'Safety refusal', 200);
        refusal.isSafetyRefusal = true;
        throw refusal;
      }
      throw err;
    }
  },
};
