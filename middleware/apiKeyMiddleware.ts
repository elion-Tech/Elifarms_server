
import { Request, Response, NextFunction } from 'express';

/**
 * Middleware to validate an API key in the request headers.
 * This ensures that only authorized clients (like our frontend) can access the API.
 */
export const validateApiKey = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.header('X-API-KEY');
  const validApiKey = process.env.INTERNAL_API_KEY;

  if (!validApiKey) {
    console.warn('INTERNAL_API_KEY is not set in environment variables. API key validation is skipped.');
    return next();
  }

  if (!apiKey || apiKey !== validApiKey) {
    return res.status(401).json({ 
      error: 'Unauthorized', 
      message: 'Invalid or missing API Key' 
    });
  }

  next();
};
