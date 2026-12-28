import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 25000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function extractApiError(error, fallbackMessage = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) {
    return {
      message: error.response.data.message,
      errors: error.response.data.errors || null,
      status: error.response.status,
    };
  }
  if (error?.code === 'ECONNABORTED') {
    return {
      message: 'The request took too long to respond. Please check your connection and try again.',
      errors: null,
      status: 408,
    };
  }
  return {
    message: fallbackMessage,
    errors: null,
    status: error?.response?.status || 0,
  };
}

export async function submitAppointmentRequest(payload) {
  const response = await apiClient.post('/appointments', payload);
  return response.data;
}

export async function lookupAppointmentRequest({ referenceCode, mobile }) {
  const response = await apiClient.get('/appointments/lookup', {
    params: { referenceCode, mobile },
  });
  return response.data;
}

export async function submitContactEnquiry(payload) {
  const response = await apiClient.post('/contacts', payload);
  return response.data;
}

export async function submitOnlineConsultation(formData) {
  const response = await apiClient.post('/online-consultations', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
}

export async function sendVitaMessage({ message, history }) {
  const response = await apiClient.post('/chat', { message, history });
  return response.data;
}

export async function sendVitaFeedback({ messageId, rating }) {
  try {
    await apiClient.post('/chat/feedback', { messageId, rating });
  } catch {
    // Non-blocking feedback acknowledgement
  }
}

/**
 * Streams Vita replies over SSE (/api/chat/stream) for near-instant first-word latency.
 */
export async function streamVitaMessage({ message, history, onDelta, onDone, onError, signal }) {
  const response = await fetch(`${API_BASE_URL}/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
    signal,
  });

  if (!response.ok) {
    let errMessage = 'Vita is unable to reply right now. Please try again in a moment.';
    try {
      const data = await response.json();
      if (data?.message) errMessage = data.message;
    } catch {
      // Ignore non-JSON error body
    }
    onError(errMessage);
    return;
  }

  const reader = response.body?.getReader();
  if (!reader) {
    onError('Streaming is not supported in this browser.');
    return;
  }

  const decoder = new TextDecoder();
  let buffer = '';
  let receivedDone = false;
  let receivedError = false;

  function processFrame(frame) {
    let eventType = 'message';
    let dataStr = '';

    for (const line of frame.split('\n')) {
      if (line.startsWith('event:')) {
        eventType = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        dataStr += line.slice(5).trim();
      }
    }

    if (!dataStr) return;
    let payload;
    try {
      payload = JSON.parse(dataStr);
    } catch {
      return;
    }

    if (eventType === 'delta' && payload.text) {
      onDelta(payload.text);
    } else if (eventType === 'done') {
      receivedDone = true;
      onDone(Array.isArray(payload.followUps) ? payload.followUps : []);
    } else if (eventType === 'error') {
      receivedError = true;
      receivedDone = true;
      onError(payload.message || 'Vita could not complete that response.');
    }
  }

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
    const frames = buffer.split('\n\n');
    buffer = frames.pop() || '';

    for (const frame of frames) {
      processFrame(frame);
    }
  }

  if (buffer.trim()) {
    processFrame(buffer.trim());
  }

  if (!receivedDone && !receivedError) {
    onDone([]);
  }
}

export async function fetchHealthStatus() {
  const response = await apiClient.get('/health');
  return response.data;
}
