using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IRedisCacheService
{
    Task<T?> GetCacheData<T>(string key);
    Task<bool> SetCacheData<T>(string key, T value, DateTimeOffset expirationTime);
    Task<bool> RemoveData(string key);
}
