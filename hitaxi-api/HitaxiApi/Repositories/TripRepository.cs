using HitaxiApi.Data;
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

            return await _context.Trips.FindAsync(tripId);
        }

        public async Task<IEnumerable<Trip>> GetAllByUserIdAsync(string userId)
        {
            if (_context.Trips == null)
              throw new InvalidOperationException("Trips set cannot be null.");

            return await _context.Trips.Where(t => t.UserId == userId).ToListAsync();
        }

        public async Task<Trip> CreateAsync(Trip trip)
        {
            if (_context.Trips == null)
              throw new InvalidOperationException("Trips set cannot be null.");

            _context.Trips.Add(trip);
            await _context.SaveChangesAsync();
            return trip;
        }

        public async Task<Trip> UpdateAsync(Trip trip)
        {
            if (_context.Trips == null)
              throw new InvalidOperationException("Trips set cannot be null.");

            _context.Trips.Update(trip);
            await _context.SaveChangesAsync();
            return trip;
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
    }
}
