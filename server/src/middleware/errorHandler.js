// Express knows this is the error handler because it has four parameters.
// Every error response of the API is built here.
export default function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  // express.json() marks broken JSON with type 'entity.parse.failed' and status 400
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }

  const statusCode = err.statusCode || err.status || 500;

  if (statusCode >= 500) {
    // Full details go to the server console only, never to the client
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }

  res.status(statusCode).json({ error: err.message });
}
