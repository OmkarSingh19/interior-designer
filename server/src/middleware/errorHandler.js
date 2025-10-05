const errorHandler = (err, _req, res, _next) => {
  const status = err.status && Number.isInteger(err.status) ? err.status : 500;
  const message = err.message || 'Internal server error';

  if (status >= 500) {
    console.error('Unhandled error:', err);
  }

  res.status(status).json({
    error: {
      message,
      details: err.details || null,
    },
  });
};

export default errorHandler;
