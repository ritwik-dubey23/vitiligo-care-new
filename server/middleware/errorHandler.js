import multer from 'multer';

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'Uploaded photo must be 5 MB or smaller.',
      });
    }
    return res.status(400).json({
      success: false,
      message: 'There was an issue uploading your photo. Please try a different image.',
    });
  }

  if (err?.name === 'ValidationError') {
    const fieldErrors = {};
    for (const [key, detail] of Object.entries(err.errors || {})) {
      fieldErrors[key] = detail.message;
    }
    return res.status(400).json({
      success: false,
      message: 'Please review the highlighted fields and try again.',
      errors: fieldErrors,
    });
  }

  if (err?.message && err.message.includes('accepted for optional photo uploads')) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request body.',
    });
  }

  const statusCode = Number.isInteger(err?.statusCode) ? err.statusCode : 500;
  const shouldExpose = statusCode < 500 || err?.expose === true;

  if (statusCode >= 500 && !err?.expose) {
    console.error('[API Error]', statusCode, err?.message || err);
  } else {
    console.warn('[API Notice]', statusCode, err?.message || err);
  }

  return res.status(statusCode).json({
    success: false,
    message: shouldExpose
      ? err?.message || 'Request could not be processed.'
      : 'An unexpected server error occurred. Please try again shortly.',
  });
}
