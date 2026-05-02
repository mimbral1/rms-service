import { env } from '../../config/env.js';

export function authMiddleware(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey || apiKey !== env.INTERNAL_API_KEY) {
    return res.status(401).json({
      message: 'Unauthorized'
    });
  }

  next();
}