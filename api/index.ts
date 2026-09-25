import type { IncomingMessage, ServerResponse } from 'http';
import app from '../src/server/app';

/**
 * Vercel Serverless Function entrypoint.
 * Routes all /api/* requests to the Express application.
 */
export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url && !req.url.startsWith('/api')) {
    req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
  }
  return app(req as any, res as any);
}
