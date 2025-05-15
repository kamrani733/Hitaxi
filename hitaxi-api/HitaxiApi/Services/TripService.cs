using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

namespace HitaxiApi.Services
{
    public class TripService : ITripService
    {
        private readonly ITripRepository _tripRepository;

        public TripService(ITripRepository tripRepository)
        {
            _tripRepository = tripRepository;
        }

        public async Task<TripResponse?> GetTripByIdAsync(string tripId) =>
            await _tripRepository.GetFullTripByIdAsync(tripId);

        public async Task<IEnumerable<TripResponse>> GetUserTrips(
            string userId,
            int pageNumber,
            int pageSize
        ) => await _tripRepository.GetAllTripsByUserIdAsync(userId, pageNumber, pageSize);

        public async Task<List<TripQuestResponse>> GetDriverTripQuestsAsync(string userId) =>
            await _tripRepository.GetDriverTripQuestsAsync(userId);

        public async Task<Trip?> CreateTripAsync(CreateTripRequest request, string userId)
        {
            var trip = new Trip
            {
                Status = request.Status,
                StartedAt = request.StartedAt,
                FinshedAt = request.FinshedAt,
                CreatedAt = DateTime.UtcNow,
                DropOffId = request.DropOffId,
                PickupId = request.PickupId,
                Distance = request.Distance,
                TotalCost = request.TotalCost,
                Tip = request.Tip,
                FinalCost = request.FinalCost,
                DriverId = request.DriverId,
                UserId = userId,
            };
            return await _tripRepository.CreateAsync(trip, userId);
        }

        public async Task<Trip?> UpdateTripAsync(EditTripRequest request, string tripId)
        {
            var existingTrip = await _tripRepository.GetByIdAsync(tripId);
            if (existingTrip == null)
                return null;

            // Only update properties that are not null or default
            if (request.TotalCost.HasValue)
                existingTrip.TotalCost = request.TotalCost.Value;

            if (request.Tip.HasValue)
                existingTrip.Tip = request.Tip.Value;

            if (request.FinalCost.HasValue)
                existingTrip.FinalCost = request.FinalCost.Value;

            if (request.Status != default)
                existingTrip.Status = request.Status;

            if (!string.IsNullOrEmpty(request.DriverId))
                existingTrip.DriverId = request.DriverId;

            existingTrip.UpdatedAt = DateTime.UtcNow; // Always update the updated timestamp

            var updatedTrip = await _tripRepository.UpdateAsync(existingTrip);
            return updatedTrip;
        }

        public async Task DeleteTripAsync(string tripId) =>
            await _tripRepository.DeleteTripAsync(tripId);

        public async Task<TripPromo> AddPromoToTripAsync(AddPromoToTripRequest request)
        {
            var tripPromo = new TripPromo
            {
                TripId = request.TripId,
                PromoId = request.PromoId,
                AppliedAmount = request.AppliedAmount,
                AppliedAt = DateTime.UtcNow,
            };

            await _tripRepository.AddPromoToTrip(tripPromo);
            return tripPromo;
        }

        public async Task<CancelTrip> CancelTrip(CancelTripRequest request, string tripId)
        {
            var cancelTrip = new CancelTrip
            {
                TripId = tripId,
                CancelReason = request.CancelReason,
                CreatedAt = DateTime.UtcNow,
            };
            return await _tripRepository.CancelTripAsync(cancelTrip);
            ;
        }

        public async Task<Trip?> AcceptTripQuest(string tripId, string userId)
        {
            return await _tripRepository.AcceptTripQuest(tripId, userId);
        }

        public async Task<TripResponse?> GetTripDetailsByIdAsync(string tripId) =>
            await _tripRepository.GetTripDetailsByIdAsync(tripId);

        public async Task<TripHistoryPagedResponse> GetUserTripHistory(
            string userId,
            int pageNumber,
            int pageSize,
            int? status
        ) => await _tripRepository.GetUserTripHistoryAsync(userId, pageNumber, pageSize, status);

        public Task<(List<TripResponse> trips, int TotalCount)> GetAllTripsWithCount(
            int pageNumber,
            int pageSize,
            DateTime? startDate,
            DateTime? endDate,
            int? status,
            int? rate,
            int? TripType,
            string? userId
        )
        {
            return _tripRepository.GetAllTripsWithCount(
                pageNumber,
                pageSize,
                startDate,
                endDate,
                status,
                rate,
                TripType,
                userId
            );
        }
    }
}
