import dotenv from 'dotenv';

import app from './app.js';

dotenv.config();

const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;

const server = app.listen(PORT, () => {
  const env = process.env.NODE_ENV || 'development';
  console.log(`Server listening on port ${PORT} in ${env} mode`);
});

const shutdown = (error) => {
  if (error) {
    console.error('Fatal server error:', error);
  }
  server.close(() => {
    process.exit(error ? 1 : 0);
  });
};

process.on('unhandledRejection', shutdown);
process.on('uncaughtException', shutdown);
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
