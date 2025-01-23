using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ITripRepository
{
        Task<Trip?> AcceptTripQuest(string tripId, string userId);
        Task<List<TripResponse>> GetDriverTripQuestsAsync(string userId);
        Task<CancelTrip> CancelTripAsync(CancelTrip cancelTrip);
        Task<Trip?> GetByIdAsync(string tripId);
        Task<TripResponse?> GetFullTripByIdAsync(string tripId);
        Task<IEnumerable<TripResponse>> GetAllTripsByUserIdAsync(string userId);
        Task<Trip?> CreateAsync(Trip trip, string userId);
        Task<Trip?> UpdateAsync(Trip trip);
        Task DeleteAsync(string tripId);
        Task<TripPromo?> AddPromoToTrip(TripPromo tripPromo);
        Task DeleteSoftTrip(string tripId);
}
