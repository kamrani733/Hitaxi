using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ITripService
    {
        Task<TripResponse?> GetTripByIdAsync(string tripId);
        Task<IEnumerable<TripResponse>> GetUserTripsAsync(string userId);
        Task<Trip> CreateTripAsync(CreateTripRequest request, string userId);
        Task<Trip?> UpdateTripAsync(CreateTripRequest request,  string tripId);
        Task DeleteTripAsync(string tripId);
        Task<TripPromo> AddPromoToTripAsync(AddPromoToTripRequest request, string tripId);

    }

