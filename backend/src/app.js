import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import authRoutes from './modules/auth/auth.routes.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      const allowedOrigins = new Set([
        process.env.CLIENT_ORIGIN,
        'http://localhost:5173',
        'http://127.0.0.1:5173',
      ].filter(Boolean));
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
  }),
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);

export default app;
