using HitaxiApi.Data;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class LocationRepository : ILocationRepository
    {
        private readonly ApplicationDbContext _context;

        public LocationRepository(ApplicationDbContext context)
        {
            _context = context ?? throw new ArgumentNullException(nameof(context));
        }

        public async Task<Location> CreateAsync(Location location)
        {
            if (_context.Locations == null)
                throw new InvalidOperationException("Locations is not initialized.");

            _context.Locations.Add(location);
            await _context.SaveChangesAsync();
            return location;
        }

        public async Task<Location?> GetTripLastAsync(string tripId)
        {
            if (_context.Locations == null)
                throw new InvalidOperationException("Locations set cannot be null.");
            return await _context
                .Locations.Where(l => l.TripId == tripId) // Filter by the user ID
                .OrderByDescending(l => l.LastUpdatedAt) // Order by the newest first
                .FirstOrDefaultAsync(); // Get the newest location or null if none exists
        }

        public async Task<Location?> GetUserLastAsync(string userId)
        {
            if (_context.Locations == null)
                throw new InvalidOperationException("Locations set cannot be null.");

            // Retrieve the latest location for the specified user
            return await _context
                .Locations.Where(l => l.UserId == userId) // Filter by the user ID
                .OrderByDescending(l => l.LastUpdatedAt) // Order by the newest first
                .FirstOrDefaultAsync(); // Get the newest location or null if none exists
        }
    }
}
