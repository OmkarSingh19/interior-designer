import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import contactRouter from './routes/contact.routes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(helmet());
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/contact', contactRouter);

app.use(errorHandler);

export default app;
