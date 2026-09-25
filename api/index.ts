import type { IncomingMessage, ServerResponse } from 'http';
import app from '../src/server/app';

/**
 * Vercel Serverless Function entrypoint.
 * Routes all /api/* requests to the Express application.
 */
export default function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    // Vercel rewrites often set req.url to '/api'.
    // Retrieve the true requested path from Vercel headers if present.
    const matchedPath = 
      (req.headers['x-matched-path'] as string) || 
      (req.headers['x-vercel-matched-path'] as string) || 
      (req.headers['x-forwarded-uri'] as string);

    if (matchedPath && matchedPath.startsWith('/api')) {
      req.url = matchedPath;
    } else if (req.url && !req.url.startsWith('/api')) {
      req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
    }

    return app(req as any, res as any);
  } catch (err: any) {
    console.error('Vercel API handler uncaught error:', err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ 
        success: false, 
        error: err.message || 'Internal server error in ArthSetu API handler' 
      }));
    }
  }
}
