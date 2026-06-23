/**
 * Cache utility – tries Redis first, falls back to in-process NodeCache.
 * This means the app works without Redis but benefits from it when available.
 */
import NodeCache from 'node-cache';
import logger from './logger.js';

let redisClient = null;
const memCache  = new NodeCache({ stdTTL: 300, checkperiod: 60 });

// ── Try to connect Redis ─────────────────────────────────────────────────────
const initRedis = async () => {
  try {
    const { default: Redis } = await import('ioredis');
    const client = new Redis({
      host:           process.env.REDIS_HOST || '127.0.0.1',
      port:           Number(process.env.REDIS_PORT) || 6379,
      password:       process.env.REDIS_PASSWORD || undefined,
      connectTimeout: 3000,
      lazyConnect:    true,
      retryStrategy:  () => null, // don't retry – fallback to mem cache
    });

    await client.connect().catch(() => null);
    await client.ping();           // throws if unreachable

    redisClient = client;
    logger.info('✅ Redis connected – using Redis cache');
  } catch {
    logger.warn('⚠️  Redis unavailable – using in-process memory cache');
  }
};

await initRedis();

// ── Public API ────────────────────────────────────────────────────────────────
export const cacheGet = async (key) => {
  try {
    if (redisClient) {
      const val = await redisClient.get(key);
      return val ? JSON.parse(val) : null;
    }
    return memCache.get(key) ?? null;
  } catch { return null; }
};

export const cacheSet = async (key, value, ttlSeconds = 300) => {
  try {
    if (redisClient) {
      await redisClient.setex(key, ttlSeconds, JSON.stringify(value));
    } else {
      memCache.set(key, value, ttlSeconds);
    }
  } catch { /* silent */ }
};

export const cacheDel = async (...keys) => {
  try {
    if (redisClient) {
      await redisClient.del(...keys);
    } else {
      keys.forEach((k) => memCache.del(k));
    }
  } catch { /* silent */ }
};

export const cacheDelPattern = async (pattern) => {
  try {
    if (redisClient) {
      const keys = await redisClient.keys(pattern);
      if (keys.length) await redisClient.del(...keys);
    } else {
      const keys = memCache.keys().filter((k) => k.includes(pattern.replace('*', '')));
      keys.forEach((k) => memCache.del(k));
    }
  } catch { /* silent */ }
};

export const isRedisConnected = () => !!redisClient;
