using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class LocationService : ILocationService
{
    private readonly ILocationRepository _locationRepository;

    public LocationService(ILocationRepository locationRepository)
    {
        _locationRepository = locationRepository;
    }

    public async Task<Location?> GetTripLastAsync(string tripId)
    {
        return await _locationRepository.GetTripLastAsync(tripId);

    }

    public async Task<Location?> GetUserLastAsync(string userId)
    {
      return await _locationRepository.GetUserLastAsync(userId);
    }

    public async Task<Location> SendLocation(SendLocationRequest request, string userId)
    {

    var location = new Location
    {
        UserId = userId,
        Lat = request.lat,
        Lng = request.lng,
        TripId = string.IsNullOrEmpty(request.tripId) ? null : request.tripId, // Assign NULL if tripId is not provided
        LastUpdatedAt = DateTime.UtcNow,
    };

    return await _locationRepository.CreateAsync(location);
    }
}
