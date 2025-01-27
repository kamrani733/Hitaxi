// ILocationRepository.cs
using HitaxiApi.Models;

public interface ILocationRepository
{
    Task<Location?> GetTripLastAsync(string tripId);
    Task<Location> CreateAsync(Location location);
    Task<Location?> GetUserLastAsync(string userId);

}
