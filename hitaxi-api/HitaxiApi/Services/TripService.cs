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

        public async Task<IEnumerable<TripResponse>> GetUserTripsAsync(string userId) =>
            await _tripRepository.GetAllTripsByUserIdAsync(userId);

       public async Task<List<TripResponse>> GetDriverTripQuestsAsync(string userId) =>
            await _tripRepository.GetDriverTripQuestsAsync(userId);

        public async Task<Trip> CreateTripAsync(CreateTripRequest request, string userId)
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
            return await _tripRepository.CreateAsync(trip);
        }

        public async Task<Trip?> UpdateTripAsync(CreateTripRequest request, string tripId)
        {
            var existingTrip = await _tripRepository.GetByIdAsync(tripId);
            if (existingTrip == null)
                return null;

            // Update the Promo properties
            existingTrip.StartedAt = request.StartedAt;
            existingTrip.FinshedAt = request.FinshedAt;
            existingTrip.Distance = request.Distance;
            existingTrip.TotalCost = request.TotalCost;
            existingTrip.Tip = request.Tip;
            existingTrip.DropOffId = request.DropOffId;
            existingTrip.PickupId = request.PickupId;
            existingTrip.FinalCost = request.FinalCost;
            existingTrip.UpdatedAt = DateTime.UtcNow;
            existingTrip.Status = request.Status;
            existingTrip.DriverId = request.DriverId;

            var updatedTrip = await _tripRepository.UpdateAsync(existingTrip);
            return updatedTrip;
        }

        public async Task DeleteTripAsync(string tripId) =>
            await _tripRepository.DeleteSoftTrip(tripId);
    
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
            return  await _tripRepository.CancelTripAsync(cancelTrip);;
        }

        public async Task<Trip?> AcceptTripQuest(string tripId, string userId)
        {
           return  await _tripRepository.AcceptTripQuest(tripId, userId);
        }
    }
}
