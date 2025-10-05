const payload = {
  name: 'Test User',
  email: 'test@example.com',
  service: 'Interior Architecture',
  message: 'Hello from automated test message.',
};

fetch('http://localhost:5000/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
})
  .then(async (res) => {
    const body = await res.text();
    console.log('STATUS', res.status);
    console.log('BODY', body);
    if (!res.ok) {
      process.exitCode = 1;
    }
  })
  .catch((error) => {
    console.error('REQUEST_ERROR', error);
    process.exit(1);
  });
