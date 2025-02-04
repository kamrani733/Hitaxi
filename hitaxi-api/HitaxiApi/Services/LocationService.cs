using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Validators;

public class LocationService : ILocationService
{
    private readonly ILocationRepository _locationRepository;
    private readonly LocationValidator _locationValidator;

    public LocationService(ILocationRepository locationRepository, LocationValidator locationValidator)
    {
        _locationRepository = locationRepository;
        _locationValidator = locationValidator;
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
    var validationResult = _locationValidator.ValidateSendLocationRequest(request, userId);
    if (!validationResult.IsValid)
    {
        throw new ArgumentException("Invalid Location request.");
    }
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
