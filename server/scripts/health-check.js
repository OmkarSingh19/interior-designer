import http from 'http';

import app from '../src/app.js';

const server = app.listen(0, () => {
  const { port } = server.address();

  const request = http.request(
    {
      hostname: '127.0.0.1',
      port,
      path: '/health',
      method: 'GET',
    },
    (response) => {
      let raw = '';

      response.setEncoding('utf8');
      response.on('data', (chunk) => {
        raw += chunk;
      });

      response.on('end', () => {
        try {
          const parsed = JSON.parse(raw);
          console.log(JSON.stringify({ status: response.statusCode, body: parsed }));
        } catch (error) {
          console.error('PARSE_ERROR', error);
          process.exitCode = 1;
        } finally {
          server.close(() => process.exit(process.exitCode ?? 0));
        }
      });
    },
  );

  request.on('error', (error) => {
    console.error('REQUEST_ERROR', error);
    process.exitCode = 1;
    server.close(() => process.exit(1));
  });

  request.end();
});

server.on('error', (error) => {
  console.error('SERVER_ERROR', error);
  process.exitCode = 1;
});
