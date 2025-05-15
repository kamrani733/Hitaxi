using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ITripService
{
    Task<Trip?> AcceptTripQuest(string tripId, string userId);
    Task<List<TripQuestResponse>> GetDriverTripQuestsAsync(string userId);
    Task<CancelTrip> CancelTrip(CancelTripRequest request, string tripId);
    Task<TripResponse?> GetTripByIdAsync(string tripId);
    Task<(List<TripResponse> trips, int TotalCount)> GetAllTripsWithCount(
        int pageNumber,
        int pageSize,
        DateTime? startDate,
        DateTime? endDate,
        int? status,
        int? rate,
        int? TripType,
        string? userId
    );
    Task<TripResponse?> GetTripDetailsByIdAsync(string tripId);
    Task<TripHistoryPagedResponse> GetUserTripHistory(
        string userId,
        int pageNumber,
        int pageSize,
        int? status
    );
    Task<IEnumerable<TripResponse>> GetUserTrips(string userId, int pageNumber, int pageSize);
    Task<Trip?> CreateTripAsync(CreateTripRequest request, string userId);
    Task<Trip?> UpdateTripAsync(EditTripRequest request, string tripId);
    Task DeleteTripAsync(string tripId);
    Task<TripPromo> AddPromoToTripAsync(AddPromoToTripRequest request);
}
