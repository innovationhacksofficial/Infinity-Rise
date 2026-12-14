interface RateLimitBucket {
  timestamps: number[];
}

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

const buckets = new Map<string, RateLimitBucket>();
const MAX_BUCKETS = 2000;

function pruneExpiredBuckets(now: number, windowMs: number) {
  if (buckets.size <= MAX_BUCKETS) return;
  for (const [key, bucket] of buckets.entries()) {
    const active = bucket.timestamps.filter((ts) => now - ts < windowMs);
    if (active.length === 0) {
      buckets.delete(key);
    } else {
      bucket.timestamps = active;
    }
  }
}

/**
 * In-memory sliding-window rate limiter keyed by client identifier (e.g. hashed IP).
 */
export function checkRateLimit(
  key: string,
  options: RateLimitOptions = { limit: 5, windowMs: 15 * 60 * 1000 }
): RateLimitResult {
  const now = Date.now();
  const { limit, windowMs } = options;

  pruneExpiredBuckets(now, windowMs);

  const existing = buckets.get(key) ?? { timestamps: [] };
  const recent = existing.timestamps.filter((ts) => now - ts < windowMs);

  if (recent.length >= limit) {
    const oldestInWindow = recent[0];
    const resetAt = oldestInWindow + windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
    existing.timestamps = recent;
    buckets.set(key, existing);
    return {
      allowed: false,
      remaining: 0,
      resetAt,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  existing.timestamps = recent;
  buckets.set(key, existing);

  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    resetAt: now + windowMs,
    retryAfterSeconds: 0,
  };
}
