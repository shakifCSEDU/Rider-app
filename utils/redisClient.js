const redis = require("redis");

const redisClient = redis.createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379"
});

/**
 * Event Listeners
 */
redisClient.on("connect", () => {
    console.log("Redis client connected!");
});

redisClient.on("error", (err) => {
    console.error("Redis connection error:", err);
});

module.exports = { redisClient };