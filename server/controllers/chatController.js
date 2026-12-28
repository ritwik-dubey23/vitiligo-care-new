import { generateVitaReply, streamVitaReply } from '../services/geminiService.js';
import { asCleanMultiline } from '../utils/validation.js';

export async function handleVitaChat(req, res, next) {
  try {
    const message = asCleanMultiline(req.body?.message, 1200);
    if (!message || message.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please type a question for Vita before sending.',
      });
    }

    const history = Array.isArray(req.body?.history) ? req.body.history : [];
    const { reply, followUps, provider } = await generateVitaReply({ message, history });

    return res.json({
      success: true,
      reply,
      followUps,
      provider,
    });
  } catch (err) {
    next(err);
  }
}

export async function handleVitaChatStream(req, res, next) {
  const message = asCleanMultiline(req.body?.message, 1200);
  if (!message || message.length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Please type a question for Vita before sending.',
    });
  }

  const history = Array.isArray(req.body?.history) ? req.body.history : [];
  let aborted = false;

  res.on('close', () => {
    if (!res.writableEnded) {
      aborted = true;
    }
  });

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') {
    res.flushHeaders();
  }

  const sendEvent = (event, payload) => {
    if (aborted || res.writableEnded) return;
    res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const result = await streamVitaReply({
      message,
      history,
      isAborted: () => aborted,
      onDelta: (text) => sendEvent('delta', { text }),
    });
    sendEvent('done', { followUps: result.followUps, provider: result.provider });
    if (!aborted && !res.writableEnded) res.end();
  } catch (err) {
    const statusCode = Number(err?.statusCode) || 500;
    const isExposed = statusCode < 500 || err?.expose === true;
    if (isExposed) {
      console.warn(`[API Notice] ${statusCode} ${err.message}`);
    } else {
      console.error('[Vita Stream Error]', err);
    }
    sendEvent('error', {
      statusCode,
      message: isExposed
        ? err.message
        : 'Vita could not reply right now. Please try again in a moment.',
    });
    if (!aborted && !res.writableEnded) res.end();
  }
}

export async function handleVitaFeedback(req, res) {
  const rating = req.body?.rating;
  if (rating !== 'up' && rating !== 'down') {
    return res.status(400).json({
      success: false,
      message: 'Feedback rating must be up or down.',
    });
  }
  return res.json({
    success: true,
    rating,
  });
}
