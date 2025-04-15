using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;

namespace HitaxiApi.Services
{
    public class RedisCache : IRedisCache
    {
        private readonly IRedisRepository _redisRepository;

        public RedisCache(IRedisRepository redisRepository)
        {
            _redisRepository = redisRepository;
        }

        public Task<T?> GetCacheData<T>(string key) => _redisRepository.GetAsync<T>(key);

        public Task<bool> SetCacheData<T>(string key, T value, DateTimeOffset expirationTime) =>
            _redisRepository.SetAsync(key, value, expirationTime);

        public Task<bool> RemoveData(string key) => _redisRepository.RemoveData(key);
    }
}
