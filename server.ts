import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDatabase } from './server/config/db.js';
import { validateAiConfiguration } from './server/services/geminiService.js';
import apiRouter from './server/routes/api.js';
import { errorHandler, notFoundHandler } from './server/middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function bootstrapServer() {
  await connectDatabase();
  validateAiConfiguration();

  const app = express();
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );

  const rawAppUrl = process.env.APP_URL?.trim();
  const allowedOrigins = new Set();
  if (rawAppUrl && rawAppUrl !== 'MY_APP_URL') {
    const cleanUrl = rawAppUrl.replace(/\/+$/, '');
    allowedOrigins.add(cleanUrl);
    if (cleanUrl.includes('://ais-dev-')) {
      allowedOrigins.add(cleanUrl.replace('://ais-dev-', '://ais-pre-'));
    } else if (cleanUrl.includes('://ais-pre-')) {
      allowedOrigins.add(cleanUrl.replace('://ais-pre-', '://ais-dev-'));
    }
  }

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/+$/, '');
        if (allowedOrigins.size === 0 || allowedOrigins.has(cleanOrigin)) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      credentials: false,
    })
  );

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // Mount REST API routes (private_uploads and data directories are never served publicly)
  app.use('/api', apiRouter);
  app.use('/api', notFoundHandler);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.use(errorHandler);

  app.listen(PORT, '0.0.0.0', () => {
    console.info(`[Server] Vitiligo Care server listening on http://localhost:${PORT}`);
  });
}

bootstrapServer().catch((err) => {
  console.error('[Server] Fatal startup error:', err);
  process.exit(1);
});
