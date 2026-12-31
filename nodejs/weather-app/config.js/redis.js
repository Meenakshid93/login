const { createClient } = require('redis');

REDIS_URL = 'redis://localhost:6379'
const redisClient = createClient({
  url: REDIS_URL
});

redisClient.on('error', (error) => {
  console.error('Redis error:', error);
});

const connectRedis = async () => {
  await redisClient.connect();
  console.log('Redis connected');
};

module.exports = {
  redisClient,
  connectRedis
};