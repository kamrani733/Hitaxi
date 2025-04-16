using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using Microsoft.Extensions.Logging;

namespace HitaxiApi.Services
{
    public class RedisCacheService : IRedisCacheService
    {
        private readonly IRedisRepository _redisRepository;
        private readonly ILogger<RedisCacheService> _logger;

        public RedisCacheService(
            IRedisRepository redisRepository,
            ILogger<RedisCacheService> logger
        )
        {
            _redisRepository = redisRepository;
            _logger = logger;
        }

        public async Task<T?> GetCacheData<T>(string key)
        {
            var data = await _redisRepository.GetAsync<T>(key);
            if (data == null)
            {
                _logger.LogInformation(
                    "Cache miss for key: {Key}. Consider fetching from DB.",
                    key
                );
                // Optionally, fetch from DB and cache
            }
            return data;
        }

        public Task<bool> SetCacheData<T>(string key, T value, DateTimeOffset expirationTime) =>
            _redisRepository.SetAsync(key, value, expirationTime);

        public Task<bool> RemoveData(string key) => _redisRepository.RemoveData(key);
    }
}
