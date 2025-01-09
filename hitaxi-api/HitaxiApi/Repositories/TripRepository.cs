using HitaxiApi.Data;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
  
    public class TripRepository : ITripRepository
    {
        private readonly ApplicationDbContext _context;

        public TripRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<Trip?> GetByIdAsync(string tripId)
        {
            if (_context.Trips == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            return await _context.Trips
                .Include(t => t.Car) // Include the related Car entity
                .FirstOrDefaultAsync(t => t.Id == tripId);
        }
        
        public async Task<TripResponse?> GetFullTripByIdAsync(string tripId)
        {
            if (_context.Trips == null || _context.TripPromos == null || _context.Promos == null)
                throw new InvalidOperationException("Trips set or Promos set cannot be null.");

            // Fetch the trip with its basic details
            var trip = await _context.Trips
                .Include(t => t.Car) // Include the related Car entity
                .FirstOrDefaultAsync(t => t.Id == tripId);

            if (trip == null)
                return null;

            // Fetch the promo ids associated with the trip
            var promoIds = await _context.TripPromos
                .Where(tp => tp.TripId == tripId)
                .Select(tp => tp.PromoId) // Get the PromoId from TripPromo
                .ToListAsync();

            // Fetch the promos corresponding to the promoIds
            var promos = await _context.Promos
                .Where(p => promoIds.Contains(p.Id)) // Fetch Promos based on PromoId
                .Select(p => p.Code) // Assuming PromoCode is a string field in Promo
                .ToListAsync();

            // Map the Trip to the TripResponse, including the Promos list
            var tripResponse = TripResponse.MapToDto(trip);
            tripResponse.Promos = promos; // Add the promo codes to the TripResponse

            return tripResponse;
        }

        public async Task<IEnumerable<TripResponse>> GetAllTripsByUserIdAsync(string userId)
        {
            if (_context.Trips == null || _context.TripPromos == null || _context.Promos == null)
                throw new InvalidOperationException("Trips set, TripPromos set, or Promos set cannot be null.");

            // Fetch all trips for the given user
            var trips = await _context.Trips
                .Where(t => t.UserId == userId && !t.IsDeleted)
                .Include(t => t.Car) // Include the related Car entity
                .ToListAsync();

            if (trips == null || !trips.Any())
                return Enumerable.Empty<TripResponse>(); // Return an empty list if no trips found for the user

            // Initialize a list to store trip responses with promos
            var tripResponses = new List<TripResponse>();

            // For each trip, fetch the associated promo codes
            foreach (var trip in trips)
            {
                // Fetch the promo ids associated with the trip
                var promoIds = await _context.TripPromos
                    .Where(tp => tp.TripId == trip.Id)
                    .Select(tp => tp.PromoId)
                    .ToListAsync();

                // Fetch the promo codes corresponding to the promoIds
                var promos = await _context.Promos
                    .Where(p => promoIds.Contains(p.Id))
                    .Select(p => p.Code)
                    .ToListAsync();

                // Map the Trip to the TripResponse, including the Promos list
                var tripResponse = TripResponse.MapToDto(trip);
                tripResponse.Promos = promos; // Add the promo codes to the TripResponse

                // Add the trip response to the list
                tripResponses.Add(tripResponse);
            }

            return tripResponses;
        }

        public async Task<Trip> CreateAsync(Trip trip)
        {
            if (_context.Trips == null)
              throw new InvalidOperationException("Trips set cannot be null.");

            _context.Trips.Add(trip);
            await _context.SaveChangesAsync();
            return trip;
        }

        public async Task<Trip?> UpdateAsync(Trip trip)
        {
            if (_context.Trips == null ||  _context.DriverProfiles==null)
                throw new InvalidOperationException("Trips set cannot be null.");

            // Retrieve the existing trip
            var existingTrip = await _context.Trips.FindAsync(trip.Id);
            if (existingTrip == null)
                return null; // Return null if the trip is not found

            // Check if the trip status is being updated to Completed
            if (existingTrip.Status != TripStatus.Completed && trip.Status == TripStatus.Completed)
            {
                // Retrieve the driver profile using the DriverId from the trip
                var driverProfile = await _context.DriverProfiles.FirstOrDefaultAsync(dp => dp.UserId == trip.DriverId);
                if (driverProfile == null)
                    throw new KeyNotFoundException("Driver profile not found.");

                // Count the number of completed trips for the driver
                var completedTripsCount = await _context.Trips.CountAsync(t => 
                    t.DriverId == trip.DriverId && t.Status == TripStatus.Completed);

                // Check if NumTrips in DriverProfile is less than the number of completed trips
                if (driverProfile.NumTrips < completedTripsCount)
                {
                    driverProfile.NumTrips += 1; // Increment NumTrips
                    _context.DriverProfiles.Update(driverProfile); // Update the driver profile
                }
            }

            // Update the trip
            _context.Trips.Update(trip);
            await _context.SaveChangesAsync();

            return trip; // Ensure a Trip object is returned
        }

        public async Task DeleteAsync(string tripId)
        {
            var trip = await GetByIdAsync(tripId);
            if (trip != null)
            {
                if (_context.Trips == null)
                  throw new InvalidOperationException("Trips set cannot be null.");

                _context.Trips.Remove(trip);
                await _context.SaveChangesAsync();
            }
        }

        public async Task DeleteSoftTrip(string tripId)
        {
            if (_context.Trips == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            var trip = await _context.Trips.FindAsync(tripId);
            if (trip == null) throw new KeyNotFoundException("Trip not found.");

            trip.IsDeleted = true;
            trip.DeletedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
        }

        public async Task<TripPromo?> AddPromoToTrip(
            TripPromo tripPromo
        )
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                // Create a new trip promo
               
                if (_context.TripPromos == null)
                throw new InvalidOperationException("TripPromos is not initialized.");

                _context.TripPromos.Add(tripPromo);
                await _context.SaveChangesAsync();
                // Commit the transaction
                await transaction.CommitAsync();
                return tripPromo;
            }
            catch (Exception)
            {
                // Rollback transaction in case of error
                await transaction.RollbackAsync();
                throw; // Re-throw the exception to propagate it
            }
        }

        public async Task<CancelTrip> CancelTripAsync(CancelTrip cancelTrip)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                // Create a new trip promo
               
                if (_context.CancelTrips == null)
                throw new InvalidOperationException("CancelTrips is not initialized.");

                _context.CancelTrips.Add(cancelTrip);
                await _context.SaveChangesAsync();
                // Commit the transaction
                await transaction.CommitAsync();
                return cancelTrip;
            }
            catch (Exception)
            {
                // Rollback transaction in case of error
                await transaction.RollbackAsync();
                throw; // Re-throw the exception to propagate it
            }        
            }
    }
}
