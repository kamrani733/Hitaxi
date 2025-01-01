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
        public async Task<Car?> AddCarToTripAsync(Car car, string tripId)
        {
            if (_context.Cars == null || _context.Trips == null)
                throw new InvalidOperationException("Cars or Trips set cannot be null.");
            
            var trip = await _context.Trips.Include(t => t.Car).FirstOrDefaultAsync(t => t.Id == tripId);
            if (trip == null)
                throw new InvalidOperationException("Trip not found.");

            if (trip.Car != null)
                throw new InvalidOperationException("Trip already has a car assigned.");

            // Add the car to the context
            await _context.Cars.AddAsync(car);
            
            // Associate the car with the trip
            trip.Car = car;

            // Update the trip in the context
            _context.Trips.Update(trip);

            // Save changes to the database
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

        public async Task<Car?> GetCarByIdAsync(string carId)
        {
            if (_context.Cars == null)
            throw new InvalidOperationException("Cars set cannot be null.");

            return await _context.Cars.FirstOrDefaultAsync(c => c.Id == carId);
        }


    }
}
