import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(60, "1 h"),
  analytics: true,
  prefix: "rl",
});

export async function checkRateLimit(
  ipHash: string,
  sessionId: string
): Promise<{ allowed: boolean; remaining: number; resetAt: Date }> {
  // Skip rate limiting in development
  if (process.env.NODE_ENV === "development") {
    return { allowed: true, remaining: 999, resetAt: new Date(Date.now() + 3600000) };
  }

  const [ipResult, sessionResult] = await Promise.all([
    ratelimit.limit(`ip:${ipHash}`),
    ratelimit.limit(`sid:${sessionId}`),
  ]);

  const allowed = ipResult.success && sessionResult.success;
  const remaining = Math.min(ipResult.remaining, sessionResult.remaining);
  const resetAt = new Date(Math.max(ipResult.reset, sessionResult.reset));

  return { allowed, remaining, resetAt };
}
