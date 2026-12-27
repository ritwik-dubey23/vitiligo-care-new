import { classifyProviderError } from './errorUtils.js';
import { getOrderedProviders, getProvidersStatus } from './providers/index.js';

const ALL_UNAVAILABLE_MESSAGE =
  'Vita is temporarily unavailable right now because our AI assistant services could not be reached. Please try again shortly, or use our Book Consultation page to speak with our clinic team.';

const lastOutcomes = {};

function getProviderTimeoutMs() {
  const parsed = Number(process.env.AI_PROVIDER_TIMEOUT_MS);
  if (Number.isFinite(parsed) && parsed >= 2000 && parsed <= 30000) {
    return parsed;
  }
  return 10000;
}

function logProviderEvent({ provider, event, category, statusCode, latencyMs }) {
  lastOutcomes[provider] = {
    event,
    category: category || 'ok',
    statusCode: statusCode || 200,
    latencyMs,
    at: new Date().toISOString(),
  };
  // Never log API keys, prompts, or patient information
  console.info(
    `[Vita AI] provider=${provider} event=${event} category=${category || 'ok'} status=${statusCode || 200} latencyMs=${latencyMs}`
  );
}

export function getAssistantStatus() {
  return {
    ...getProvidersStatus(),
    lastOutcomes: { ...lastOutcomes },
  };
}

export async function generateWithFallback({ message, history, providerOverrides = null }) {
  const providers = getOrderedProviders(providerOverrides);
  const timeoutMs = getProviderTimeoutMs();
  let attemptedCount = 0;

  for (const provider of providers) {
    if (!provider.isConfigured()) {
      logProviderEvent({
        provider: provider.name,
        event: 'skip',
        category: 'not_configured',
        statusCode: 503,
        latencyMs: 0,
      });
      continue;
    }

    attemptedCount += 1;
    const start = Date.now();
    try {
      const result = await provider.generate({ message, history, timeoutMs });
      logProviderEvent({
        provider: provider.name,
        event: 'success',
        category: 'ok',
        statusCode: 200,
        latencyMs: Date.now() - start,
      });
      return {
        ...result,
        provider: provider.name,
      };
    } catch (err) {
      const info = classifyProviderError(err);
      logProviderEvent({
        provider: provider.name,
        event: info.shouldFallback ? 'fallback' : 'stop',
        category: info.category,
        statusCode: info.statusCode,
        latencyMs: Date.now() - start,
      });

      if (!info.shouldFallback) {
        if (info.category === 'safety_refusal') {
          return {
            reply: info.message,
            followUps: [
              'Is vitiligo contagious?',
              'How do I book a dermatologist visit?',
              'What treatments does Vitiligo Care explain?',
            ],
            provider: provider.name,
          };
        }
        const finalErr = new Error(info.message);
        finalErr.statusCode = info.statusCode;
        finalErr.expose = true;
        throw finalErr;
      }
    }
  }

  const unavailableErr = new Error(
    attemptedCount === 0
      ? 'Vita is currently unavailable because no AI provider API key is configured. Please add GEMINI_API_KEY, OPENAI_API_KEY, or GROQ_API_KEY in Settings > Secrets.'
      : ALL_UNAVAILABLE_MESSAGE
  );
  unavailableErr.statusCode = 503;
  unavailableErr.expose = true;
  throw unavailableErr;
}

export async function streamWithFallback({
  message,
  history,
  onDelta,
  isAborted,
  providerOverrides = null,
}) {
  const providers = getOrderedProviders(providerOverrides);
  const timeoutMs = getProviderTimeoutMs();
  let attemptedCount = 0;

  for (const provider of providers) {
    if (isAborted?.()) {
      return { followUps: [], provider: provider.name };
    }

    if (!provider.isConfigured()) {
      logProviderEvent({
        provider: provider.name,
        event: 'skip',
        category: 'not_configured',
        statusCode: 503,
        latencyMs: 0,
      });
      continue;
    }

    attemptedCount += 1;
    const start = Date.now();
    let emittedAny = false;

    const guardedOnDelta = (text) => {
      if (text) emittedAny = true;
      onDelta(text);
    };

    try {
      const result = await provider.stream({
        message,
        history,
        onDelta: guardedOnDelta,
        isAborted,
        timeoutMs,
      });
      logProviderEvent({
        provider: provider.name,
        event: 'stream_success',
        category: 'ok',
        statusCode: 200,
        latencyMs: Date.now() - start,
      });
      return {
        ...result,
        provider: provider.name,
      };
    } catch (err) {
      const info = classifyProviderError(err);
      logProviderEvent({
        provider: provider.name,
        event: !emittedAny && info.shouldFallback ? 'fallback' : 'stop',
        category: info.category,
        statusCode: info.statusCode,
        latencyMs: Date.now() - start,
      });

      // Safety refusals or user validation errors never trigger fallback
      if (!info.shouldFallback) {
        if (info.category === 'safety_refusal') {
          if (!emittedAny) onDelta(info.message);
          return {
            followUps: [
              'Is vitiligo contagious?',
              'How do I book a dermatologist visit?',
              'What treatments does Vitiligo Care explain?',
            ],
            provider: provider.name,
          };
        }
        const finalErr = new Error(info.message);
        finalErr.statusCode = info.statusCode;
        finalErr.expose = true;
        throw finalErr;
      }

      // If text was already streamed to the user, do not splice a second provider mid-sentence
      if (emittedAny) {
        const midStreamErr = new Error(
          'The response was interrupted briefly. Please send your question again.'
        );
        midStreamErr.statusCode = 502;
        midStreamErr.expose = true;
        throw midStreamErr;
      }
    }
  }

  const unavailableErr = new Error(
    attemptedCount === 0
      ? 'Vita is currently unavailable because no AI provider API key is configured. Please add GEMINI_API_KEY, OPENAI_API_KEY, or GROQ_API_KEY in Settings > Secrets.'
      : ALL_UNAVAILABLE_MESSAGE
  );
  unavailableErr.statusCode = 503;
  unavailableErr.expose = true;
  throw unavailableErr;
}
