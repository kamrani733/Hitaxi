using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IRedisRepository
{
    Task<T?> GetAsync<T>(string key);
    Task<bool> SetAsync<T>(string key, T value, DateTimeOffset expiration);
    Task<bool> RemoveData(string key); // ✅ Add this
}
