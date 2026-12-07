import express, { type NextFunction, type Request, type Response } from 'express';
import compression from 'compression';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { accountRoutes } from './accounts.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const app = express();
const PORT: number = Number(process.env.PORT) || 9042;
const HOST: string = process.env.HOST || '0.0.0.0';

app.disable('x-powered-by');
app.use(compression());

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'learn.kbs-cloud.com',
    timestamp: new Date().toISOString(),
  });
});

const origin = new URL(process.env.LEARN_ORIGIN || (process.argv.includes('--dev')
  ? 'http://localhost:5173' : 'https://learn.kbs-cloud.com')).origin;
app.use('/api', accountRoutes(process.env.LEARN_DB_PATH || path.resolve('data/learn.sqlite'), origin));

app.use(
  express.static(distDir, {
    maxAge: '7d',
    setHeaders(res, filePath: string) {
      if (filePath.endsWith('index.html') || filePath.endsWith('sw.js')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      }
    },
  }),
);

app.get('*', (req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith('/api')) {
    next();
    return;
  }
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`KBS Learn server running at http://${HOST}:${PORT}`);
});
