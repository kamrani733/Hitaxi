using Azure.Core;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;

namespace HitaxiApi.Services
{
        public class TripService : ITripService
    {
        private readonly ITripRepository _tripRepository;

        public TripService(ITripRepository tripRepository)
        {
            _tripRepository = tripRepository;
        }

        public async Task<Trip?> GetTripByIdAsync(string tripId) =>
            await _tripRepository.GetByIdAsync(tripId);

        public async Task<IEnumerable<Trip>> GetUserTripsAsync(string userId) =>
            await _tripRepository.GetAllByUserIdAsync(userId);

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

        public async Task<Trip> UpdateTripAsync(Trip trip) =>
            await _tripRepository.UpdateAsync(trip);

        public async Task DeleteTripAsync(string tripId) =>
            await _tripRepository.DeleteAsync(tripId);
    }
}
