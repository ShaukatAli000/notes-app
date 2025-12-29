import { ratelimit } from '../config/upstash.js';

export default async function rateLimiter(req, res, next) {
  try {
    const { success } = await ratelimit.limit('my-rate-key');
    if (!success) {
      return res
        .status(429)
        .json({ error: 'Too many requests,please try again later' });
    }
    next();
  } catch (err) {
    console.log('Rate Limit Error:', err);
    next(err);
  }
}
