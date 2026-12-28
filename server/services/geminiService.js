import {
  generateWithFallback,
  streamWithFallback,
  getAssistantStatus,
  validateAiConfiguration,
} from './ai/orchestrator.js';

export { getAssistantStatus, validateAiConfiguration };

export async function generateVitaReply({ message, history }) {
  return generateWithFallback({ message, history });
}

export async function streamVitaReply({ message, history, onDelta, isAborted }) {
  return streamWithFallback({ message, history, onDelta, isAborted });
}
