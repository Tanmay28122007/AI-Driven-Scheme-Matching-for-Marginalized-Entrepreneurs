import type { IncomingMessage, ServerResponse } from 'http';
import app from './app';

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

    const queryString = req.url && req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    if (matchedPath && matchedPath.startsWith('/api')) {
      req.url = matchedPath.includes('?') ? matchedPath : `${matchedPath}${queryString}`;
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
