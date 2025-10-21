import createError from 'http-errors';

export function notFoundHandler(_req, _res, next) {
  next(createError(404, 'Not found'));
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const details = err.details || undefined;
  res.status(status).json({ error: { message, details } });
}
