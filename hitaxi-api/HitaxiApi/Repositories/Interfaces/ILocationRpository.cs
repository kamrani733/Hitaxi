// ILocationRepository.cs
using HitaxiApi.Models;

public interface ILocationRepository
{
    
    Task<Location> CreateAsync(Location location);
    Task<Location?> GetUserLastAsync(string userId);

}
