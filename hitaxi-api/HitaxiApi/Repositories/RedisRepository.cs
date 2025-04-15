using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using StackExchange.Redis;

namespace HitaxiApi.Repositories
{
    public class RedisRepository : IRedisRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly IDatabase _db;

        public RedisRepository(ApplicationDbContext context, IConnectionMultiplexer redis)
        {
            _context = context;
            _db = redis.GetDatabase(); // <- This gives you the Redis database instance
        }

        public async Task<T?> GetAsync<T>(string key)
        {
            var data = await _db.StringGetAsync(key);
            return data.IsNullOrEmpty ? default : JsonConvert.DeserializeObject<T>(data!);
        }

        public async Task<bool> SetAsync<T>(string key, T value, DateTimeOffset expiration)
        {
            var data = JsonConvert.SerializeObject(value);
            var expiry = expiration - DateTimeOffset.Now;
            return await _db.StringSetAsync(key, data, expiry);
        }

        public async Task<bool> RemoveData(string key)
        {
            return await _db.KeyDeleteAsync(key);
        }
    }
}
