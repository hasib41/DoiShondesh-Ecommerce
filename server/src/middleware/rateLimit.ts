import { Request, Response, NextFunction } from 'express';

interface RateLimitStore {
    [key: string]: { count: number; resetTime: number };
}

const stores: { [key: string]: RateLimitStore } = {};

interface RateLimitOptions {
    windowMs?: number;     // Time window in ms
    maxRequests?: number;  // Max requests per window
    name?: string;         // Unique name for this limiter
}

export const rateLimit = (options: RateLimitOptions = {}) => {
    const {
        windowMs = 60 * 1000,  // 1 minute default
        maxRequests = 100,      // 100 requests default
        name = 'default'
    } = options;

    if (!stores[name]) {
        stores[name] = {};
    }
    const store = stores[name];

    return (req: Request, res: Response, next: NextFunction): void => {
        const ip = req.ip || req.socket.remoteAddress || 'unknown';
        const now = Date.now();

        if (!store[ip] || now > store[ip].resetTime) {
            store[ip] = { count: 1, resetTime: now + windowMs };
        } else {
            store[ip].count++;
        }

        if (store[ip].count > maxRequests) {
            const retryAfter = Math.ceil((store[ip].resetTime - now) / 1000);
            res.set('Retry-After', String(retryAfter));
            res.status(429).json({
                error: 'Too many requests',
                retryAfter
            });
            return;
        }

        res.set('X-RateLimit-Limit', String(maxRequests));
        res.set('X-RateLimit-Remaining', String(maxRequests - store[ip].count));

        next();
    };
};

// Preset rate limiters
export const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 10,           // 10 attempts
    name: 'auth'
});

export const apiRateLimit = rateLimit({
    windowMs: 60 * 1000,  // 1 minute
    maxRequests: 200,      // 200 requests
    name: 'api'
});
