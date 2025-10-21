import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { createServer } from 'http';
import { connectToDatabase } from './db/mongoose.js';
import { apiRouter } from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errors.js';
import { Item } from './models/Item.js';

const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

async function bootstrap() {
  const app = express();

  app.use(pinoHttp({ logger }));
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  const port = Number(process.env.PORT || 4000);
  const server = createServer(app);

  await connectToDatabase(logger);

  if (process.env.SYNC_INDEXES === 'true') {
    logger.info('Syncing indexes...');
    await Promise.all([
      Item.syncIndexes(),
    ]);
    logger.info('Indexes synced');
  }

  server.listen(port, () => {
    logger.info({ port }, 'API server listening');
  });
}

bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', err);
  process.exit(1);
});
