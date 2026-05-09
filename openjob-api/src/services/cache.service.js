const redis = require('../config/redis');

const CACHE_TTL = 3600; // 1 hour in seconds

class CacheService {
  async get(key) {
    const result = await redis.get(key);
    if (!result) return null;
    return JSON.parse(result);
  }

  async set(key, value, ttl = CACHE_TTL) {
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
  }

  async del(key) {
    await redis.del(key);
  }

  async delByPattern(pattern) {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  }
}

module.exports = new CacheService();
