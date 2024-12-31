using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface ITripService
    {
        Task<Trip?> GetTripByIdAsync(string tripId);
        Task<IEnumerable<Trip>> GetUserTripsAsync(string userId);
        Task<Trip> CreateTripAsync(CreateTripRequest request, string userId);
        Task<Trip?> UpdateTripAsync(CreateTripRequest request,  string tripId);
        Task DeleteTripAsync(string tripId);
    }

