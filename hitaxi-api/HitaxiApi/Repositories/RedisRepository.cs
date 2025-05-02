using System.Text.Json;
using HitaxiApi.Data;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using StackExchange.Redis;

namespace HitaxiApi.Repositories
{
    public class RedisRepository : IRedisRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly IDatabase _db;
        private readonly ILogger<RedisRepository> _logger;

        public RedisRepository(
            ApplicationDbContext context,
            IConnectionMultiplexer redis,
            ILogger<RedisRepository> logger
        )
        {
            _context = context;
            _db = redis.GetDatabase(); // This gives you the Redis database instance
            _logger = logger;
        }

        public async Task<T?> GetAsync<T>(string key)
        {
            try
            {
                var data = await _db.StringGetAsync(key);
                if (data.IsNullOrEmpty)
                {
                    _logger.LogInformation("Cache miss for key: {Key}", key);
                    return default; // Cache miss, no data found
                }
                _logger.LogInformation("Cache hit for key: {Key}", key);
                return JsonSerializer.Deserialize<T>(data.ToString()); // Deserialize using System.Text.Json
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error occurred while fetching from Redis cache.");
                return default; // Handle errors gracefully
            }
        }

        public async Task<bool> SetAsync<T>(string key, T value, DateTimeOffset expiration)
        {
            try
            {
                var data = JsonSerializer.Serialize(value); // Serialize using System.Text.Json
                var expiry = expiration - DateTimeOffset.Now;
                var result = await _db.StringSetAsync(key, data, expiry);
                if (result)
                {
                    _logger.LogInformation(
                        "Data cached successfully for key: {Key} with expiration: {Expiration}",
                        key,
                        expiry
                    );
                }
                return result;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error occurred while setting data to Redis cache.");
                return false; // Return false in case of error
            }
        }

        public async Task<bool> RemoveData(string key)
        {
            try
            {
                var result = await _db.KeyDeleteAsync(key);
                if (result)
                {
                    _logger.LogInformation("Cache data removed for key: {Key}", key);
                }
                return result;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error occurred while removing data from Redis cache.");
                return false; // Return false in case of error
            }
        }
    }
}
