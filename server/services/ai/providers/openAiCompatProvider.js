import {
  buildOpenAiMessages,
  createFollowUpStreamSplitter,
  splitAnswerAndFollowUps,
} from '../constants.js';
import { createCategorizedError } from '../errorUtils.js';

/**
 * Reusable factory for OpenAI and OpenAI-compatible providers (Groq, Together, etc.).
 * Keeps API keys strictly server-side and uses native fetch with AbortSignal timeouts.
 */
export function createOpenAiCompatibleProvider({
  name,
  label,
  envKey,
  placeholderValue,
  endpoint,
  defaultModel,
  modelEnvKey,
}) {
  function getApiKey() {
    const key = process.env[envKey]?.trim();
    if (!key || (placeholderValue && key === placeholderValue)) return '';
    return key;
  }

  function getModel() {
    return process.env[modelEnvKey]?.trim() || defaultModel;
  }

  async function buildHttpError(response) {
    let errText = '';
    let errCode = '';
    try {
      const json = await response.json();
      errText = String(json?.error?.message || '');
      errCode = String(json?.error?.code || json?.error?.type || '');
    } catch {
      errText = `${label} returned HTTP ${response.status}`;
    }

    const err = new Error(errText || `${label} HTTP ${response.status}`);
    err.statusCode = response.status;
    err.code = errCode;
    return err;
  }

  return {
    name,
    label,

    isConfigured() {
      return Boolean(getApiKey());
    },

    async generate({ message, history, timeoutMs = 14000 }) {
      const apiKey = getApiKey();
      if (!apiKey) {
        throw createCategorizedError('not_configured', `${envKey} is not configured.`, 503);
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: getModel(),
          messages: buildOpenAiMessages(history, message),
          temperature: 0.4,
          max_tokens: 450,
          stream: false,
        }),
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!response.ok) {
        throw await buildHttpError(response);
      }

      const data = await response.json();
      const choice = data?.choices?.[0];
      if (choice?.finish_reason === 'content_filter') {
        const refusal = createCategorizedError('safety_refusal', 'Safety refusal', 200);
        refusal.isSafetyRefusal = true;
        throw refusal;
      }

      const rawText = choice?.message?.content?.trim();
      if (!rawText) {
        throw createCategorizedError('empty_response', `${label} returned empty output.`, 502);
      }

      return splitAnswerAndFollowUps(rawText, history, message);
    },

    async stream({ message, history, onDelta, isAborted, timeoutMs = 16000 }) {
      const apiKey = getApiKey();
      if (!apiKey) {
        throw createCategorizedError('not_configured', `${envKey} is not configured.`, 503);
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: getModel(),
          messages: buildOpenAiMessages(history, message),
          temperature: 0.4,
          max_tokens: 450,
          stream: true,
        }),
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!response.ok) {
        throw await buildHttpError(response);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw createCategorizedError('unavailable', `${label} stream body unavailable.`, 502);
      }

      const decoder = new TextDecoder();
      const splitter = createFollowUpStreamSplitter(onDelta);
      let buffer = '';

      while (true) {
        if (isAborted?.()) {
          await reader.cancel().catch(() => {});
          break;
        }
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const payloadStr = line.slice(5).trim();
          if (payloadStr === '[DONE]') continue;

          let parsed;
          try {
            parsed = JSON.parse(payloadStr);
          } catch {
            continue;
          }

          const choice = parsed?.choices?.[0];
          if (choice?.finish_reason === 'content_filter') {
            const refusal = createCategorizedError('safety_refusal', 'Safety refusal', 200);
            refusal.isSafetyRefusal = true;
            throw refusal;
          }
          const deltaText = choice?.delta?.content;
          if (deltaText) {
            splitter.push(deltaText);
          }
        }
      }

      const result = splitter.finish(history, message);
      if (result.emittedLength === 0 && !isAborted?.()) {
        throw createCategorizedError('empty_response', `${label} returned empty output.`, 502);
      }
      return { followUps: result.followUps };
    },
  };
}
