/**
 * Classifies AI provider errors into safe, secret-free categories and decides
 * whether fallback to the next configured provider should occur.
 */
function sanitizeDetailCode(raw) {
  if (!raw) return '';
  const cleaned = String(raw).trim();
  if (/^[a-zA-Z0-9_.-]{2,48}$/.test(cleaned)) {
    return cleaned;
  }
  return '';
}

export function classifyProviderError(err) {
  const status = Number(err?.status || err?.statusCode) || 0;
  const code = String(err?.code || err?.error?.code || err?.error?.status || '');
  const detailCode = sanitizeDetailCode(code);
  const name = String(err?.name || '');
  const msg = String(err?.message || '');

  // Explicit safety refusal or user validation error must NOT trigger fallback
  if (err?.isSafetyRefusal || err?.category === 'safety_refusal') {
    return {
      category: 'safety_refusal',
      detailCode: 'safety_refusal',
      statusCode: 200,
      shouldFallback: false,
      message:
        'I can only share general educational information about vitiligo. For personal medical guidance, please consult a qualified dermatologist.',
    };
  }

  if (err?.category === 'user_validation') {
    return {
      category: 'user_validation',
      detailCode: 'user_validation',
      statusCode: 400,
      shouldFallback: false,
      message: err.message || 'Please enter a valid question for Vita.',
    };
  }

  if (err?.category === 'not_configured') {
    return {
      category: 'not_configured',
      detailCode: 'not_configured',
      statusCode: 503,
      shouldFallback: true,
      message: 'Provider is not configured.',
    };
  }

  // Timeout / abort
  if (
    name === 'AbortError' ||
    name === 'TimeoutError' ||
    code === 'ETIMEDOUT' ||
    code === 'ECONNABORTED' ||
    /timed? ?out|abort/i.test(msg)
  ) {
    return {
      category: 'timeout',
      detailCode: detailCode || 'timeout',
      statusCode: 504,
      shouldFallback: true,
      message: 'Provider request timed out.',
    };
  }

  // Quota / rate limits
  if (
    status === 429 ||
    /RESOURCE_EXHAUSTED|insufficient_quota|credit_balance|rate[_ ]?limit|quota/i.test(msg) ||
    /insufficient_quota|credit_balance|rate_limit/i.test(code)
  ) {
    const isQuota = /insufficient_quota|credit_balance|quota|RESOURCE_EXHAUSTED/i.test(`${msg} ${code}`);
    return {
      category: isQuota ? 'quota' : 'rate_limit',
      detailCode: detailCode || (isQuota ? 'insufficient_quota' : 'rate_limit_exceeded'),
      statusCode: 429,
      shouldFallback: true,
      message: isQuota ? 'Provider quota exceeded.' : 'Provider rate limit reached.',
    };
  }

  // Authentication / invalid API key (trigger fallback so secondary provider can serve)
  if (
    status === 401 ||
    status === 403 ||
    /API_KEY_INVALID|invalid_api_key|UNAUTHENTICATED|PERMISSION_DENIED|invalid api key|incorrect api key/i.test(
      `${msg} ${code}`
    )
  ) {
    return {
      category: 'auth_invalid',
      detailCode: detailCode || 'invalid_api_key',
      statusCode: status || 401,
      shouldFallback: true,
      message: 'Provider authentication failed.',
    };
  }

  // Provider model not found or unavailable
  if (
    status === 404 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    /NOT_FOUND|model.*not found|service unavailable|overloaded|ENOTFOUND|ECONNREFUSED|ECONNRESET|fetch failed/i.test(
      `${msg} ${code}`
    )
  ) {
    return {
      category: 'unavailable',
      detailCode: detailCode || (status === 404 ? 'model_not_found' : 'service_unavailable'),
      statusCode: status || 503,
      shouldFallback: true,
      message: 'Provider service temporarily unavailable.',
    };
  }

  // Server-side 5xx errors
  if (status >= 500) {
    return {
      category: 'server_error',
      detailCode: detailCode || `http_${status}`,
      statusCode: status,
      shouldFallback: true,
      message: 'Provider encountered a temporary error.',
    };
  }

  // Empty response
  if (err?.category === 'empty_response') {
    return {
      category: 'empty_response',
      detailCode: 'empty_response',
      statusCode: 502,
      shouldFallback: true,
      message: 'Provider returned an empty response.',
    };
  }

  // 400 invalid argument on provider side (e.g. bad key or payload quirk)
  if (status === 400) {
    const looksLikeKeyError = /key|auth|credential/i.test(msg);
    return {
      category: looksLikeKeyError ? 'auth_invalid' : 'bad_request',
      detailCode: detailCode || (looksLikeKeyError ? 'invalid_api_key' : 'bad_request'),
      statusCode: 400,
      shouldFallback: looksLikeKeyError,
      message: looksLikeKeyError
        ? 'Provider authentication failed.'
        : 'The request could not be processed.',
    };
  }

  // Unknown upstream error — safe to try fallback
  return {
    category: 'unknown_error',
    detailCode: detailCode || 'unknown_error',
    statusCode: status || 502,
    shouldFallback: true,
    message: 'Provider request failed.',
  };
}

export function createCategorizedError(category, message, statusCode) {
  const err = new Error(message);
  err.category = category;
  err.statusCode = statusCode;
  return err;
}

export function withTimeout(promise, timeoutMs, label = 'Provider') {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(createCategorizedError('timeout', `${label} timed out after ${timeoutMs}ms`, 504));
    }, timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timer));
}
