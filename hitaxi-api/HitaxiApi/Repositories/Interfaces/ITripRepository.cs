using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ITripRepository
{
    Task DeleteTripAsync(string tripId);
    Task<Trip?> AcceptTripQuest(string tripId, string userId);
    Task<List<TripQuestResponse>> GetDriverTripQuestsAsync(string userId);
    Task<TripResponse?> GetTripDetailsByIdAsync(string tripId);
    Task<CancelTrip> CancelTripAsync(CancelTrip cancelTrip);
    Task<Trip?> GetByIdAsync(string tripId);
    Task<TripResponse?> GetFullTripByIdAsync(string tripId);
    Task<IEnumerable<TripResponse>> GetAllTripsByUserIdAsync(
        string userId,
        int pageNumber,
        int pageSize
    );
    Task<TripHistoryPagedResponse> GetUserTripHistoryAsync(
        string userId,
        int pageNumber,
        int pageSize,
        int? status
    );
    Task<(List<TripResponse> Trips, int TotalCount)> GetAllTripsWithCount(
        int pageNumber,
        int pageSize,
        DateTime? startDate,
        DateTime? endDate,
        int? status,
        int? rate,
        int? tripType,
        string? userId
    );
    Task<Trip?> CreateAsync(Trip trip, string userId);
    Task<Trip?> UpdateAsync(Trip trip);
    Task DeleteAsync(string tripId);
    Task<TripPromo?> AddPromoToTrip(TripPromo tripPromo);
    Task DeleteSoftTrip(string tripId);
}
