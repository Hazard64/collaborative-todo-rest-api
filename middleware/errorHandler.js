function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({ error: 'Request body contains invalid JSON.' });
  }
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    const details = err.name === 'ValidationError'
      ? Object.values(err.errors).map((item) => item.message)
      : ['One or more fields have an invalid value.'];
    return res.status(400).json({ error: 'Validation failed.', details });
  }

  const status = Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode < 600
    ? err.statusCode
    : 500;
  const message = status === 500 ? 'Internal server error.' : (err.message || 'Request failed.');
  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }
  return res.status(status).json({ error: message });
}

module.exports = errorHandler;
