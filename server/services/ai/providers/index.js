import { DEFAULT_PROVIDER_PRIORITY } from '../constants.js';
import { geminiProvider } from './geminiProvider.js';
import { createOpenAiCompatibleProvider } from './openAiCompatProvider.js';

export const openAiProvider = createOpenAiCompatibleProvider({
  name: 'openai',
  label: 'OpenAI',
  envKey: 'OPENAI_API_KEY',
  placeholderValue: 'MY_OPENAI_API_KEY',
  endpoint: 'https://api.openai.com/v1/chat/completions',
  defaultModel: 'gpt-4o-mini',
  modelEnvKey: 'OPENAI_MODEL',
});

export const groqProvider = createOpenAiCompatibleProvider({
  name: 'groq',
  label: 'Groq',
  envKey: 'GROQ_API_KEY',
  placeholderValue: 'MY_GROQ_API_KEY',
  endpoint: 'https://api.groq.com/openai/v1/chat/completions',
  defaultModel: 'llama-3.3-70b-versatile',
  modelEnvKey: 'GROQ_MODEL',
});

export const PROVIDER_REGISTRY = {
  gemini: geminiProvider,
  openai: openAiProvider,
  groq: groqProvider,
};

export function getProviderPriority() {
  const configured = process.env.AI_PROVIDER_PRIORITY?.trim();
  if (!configured) return [...DEFAULT_PROVIDER_PRIORITY];

  const list = configured
    .split(',')
    .map((p) => p.trim().toLowerCase())
    .filter((p) => Boolean(PROVIDER_REGISTRY[p]));

  const unique = [...new Set(list)];
  return unique.length > 0 ? unique : [...DEFAULT_PROVIDER_PRIORITY];
}

export function getOrderedProviders(overrides = null) {
  const priority = getProviderPriority();
  return priority
    .map((name) => overrides?.[name] || PROVIDER_REGISTRY[name])
    .filter(Boolean);
}

export function getProvidersStatus() {
  const priority = getProviderPriority();
  const configured = {};
  for (const [name, provider] of Object.entries(PROVIDER_REGISTRY)) {
    configured[name] = provider.isConfigured();
  }
  return {
    priority,
    configured,
    anyConfigured: Object.values(configured).some(Boolean),
  };
}
