using HitaxiApi.Data;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using HitaxiApi.Exceptions;
using HitaxiApi.DTOs.Requests; // Add this line to import the custom exception

namespace HitaxiApi.Repositories
{
    public class CarRepository : ICarRepository
    {
       
    private readonly ApplicationDbContext _context;

    public CarRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }
        public async Task<Car> AddCarToTripAsync(Car car)
        {
            if (_context.Cars == null)
            throw new InvalidOperationException("Cars set cannot be null.");

            _context.Cars.Add(car);
            await _context.SaveChangesAsync();
            return car;
        }

        public async Task<Car?> GetCarByTripIdAsync(string id)
        {
          if (_context.Cars == null)
                throw new InvalidOperationException("Cars set cannot be null.");

            return await _context.Cars
                .Include(c => c.Trip)
                .FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<Car?> GetCarByIdAsync(string tripId)
        {
            if (_context.Cars == null)
            throw new InvalidOperationException("Cars set cannot be null.");

            return await _context.Cars
                .Include(c => c.Trip)
                .FirstOrDefaultAsync(c => c.TripId == tripId);
        }


    }
}
