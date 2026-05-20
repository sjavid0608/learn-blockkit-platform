import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Initialize Redis client for rate limiting
let ratelimit: Ratelimit | null = null;

function initializeRateLimit(): Ratelimit {
  if (ratelimit) {
    return ratelimit;
  }

  try {
    ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(10, '1 h'), // 10 requests per hour by default
    });
    return ratelimit;
  } catch (error) {
    console.warn('Rate limiting not available:', error);
    // Return a mock ratelimit that always allows
    return {
      limit: async () => ({ success: true, limit: 10, remaining: 10, reset: 0, pending: Promise.resolve() }),
      resetKey: async () => {}
    } as any;
  }
}

/**
 * Check if a request is rate limited
 */
export async function checkRateLimit(
  key: string,
  limiter?: { limit: number; window: number }
): Promise<boolean> {
  try {
    const rl = initializeRateLimit();

    if (limiter) {
      const customRL = new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(limiter.limit, `${limiter.window} h`),
      });

      const { success } = await customRL.limit(key);
      return success;
    }

    const { success } = await rl.limit(key);
    return success;
  } catch (error) {
    console.error('Rate limit check error:', error);
    // Allow if rate limiting fails
    return true;
  }
}

/**
 * Reset rate limit for a key
 * Note: Upstash Ratelimit doesn't provide a reset method,
 * so this is a no-op. Rate limits expire based on window.
 */
export async function resetRateLimit(key: string): Promise<void> {
  try {
    const redis = Redis.fromEnv();
    // Delete the key from Redis to reset the rate limit
    await redis.del(key);
  } catch (error) {
    console.error('Rate limit reset error:', error);
  }
}

// Common rate limit configurations
export const RATE_LIMITS = {
  PUBLISH: { limit: 30, window: 1 }, // 30 publishes per hour
  SYNC: { limit: 5, window: 1 }, // 5 syncs per hour
  API: { limit: 60, window: 1 }, // 60 API calls per hour
  LOGIN: { limit: 10, window: 1 }, // 10 login attempts per hour
};
