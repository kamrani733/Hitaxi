using HitaxiApi.Data;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using NetTopologySuite.Geometries;

namespace HitaxiApi.Repositories
{
    public class CarRepository : ICarRepository
    {
       
    private readonly ApplicationDbContext _context;

    public CarRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }
    private bool IsPeakHour(DateTime localTime)
    {
        return (localTime.Hour >= 7 && localTime.Hour < 9) || 
            (localTime.Hour >= 17 && localTime.Hour < 20);
    }

    public async Task<Car?> AddCarToTripAsync(Car car, string tripId)
    {
        if (_context.Cars == null || _context.Trips == null)
            throw new InvalidOperationException("Cars or Trips set cannot be null.");

        var trip = await _context.Trips
            .Include(t => t.Car)
            .Include(t => t.PickupAddress)
            .Include(t => t.DropOffAddress)
            .FirstOrDefaultAsync(t => t.Id == tripId);

        if (trip == null)
            throw new InvalidOperationException("Trip not found.");
        if (trip.Car != null)
            throw new InvalidOperationException("Trip already has a car assigned.");

            // Check if within city
            var isWithinCity = false;

        // Convert trip time to Kyiv timezone
        var tripTime = TimeZoneInfo.ConvertTimeFromUtc(trip.CreatedAt, TimeZoneInfo.FindSystemTimeZoneById("Europe/Kyiv"));
        var isPeakHour = IsPeakHour(tripTime);

        // Calculate price
        var distance = CalculateDistance(
            double.Parse(trip.PickupAddress.Lat), double.Parse(trip.PickupAddress.Lng),
            double.Parse(trip.DropOffAddress.Lat), double.Parse(trip.DropOffAddress.Lng));
        
        var isWeatherConditionBad = car.WeatherType == WeatherType.Rainy || car.WeatherType == WeatherType.Snowy;
        var isHighDemand = false; // Placeholder since demand calculation is not implemented
        
        var price = CalculatePrice(distance, car.CarType, isWithinCity, isPeakHour, isWeatherConditionBad, isHighDemand);
        
        // Assign calculated price to the trip
        trip.TotalCost = (decimal)price;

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

    private double CalculatePrice(double distance, CarType carType, bool isWithinCity, bool isPeakHour, bool isWeatherConditionBad, bool isHighDemand)
    {
        double baseFare, ratePerKm;

        // Define rates based on car type
        switch (carType)
        {
            case CarType.Standard:
                baseFare = 40;
                ratePerKm = isWithinCity ? 15 : 17;
                break;
            case CarType.Comfort:
                baseFare = 50;
                ratePerKm = isWithinCity ? 18.5 : 21;
                break;
            case CarType.Business:
                baseFare = 65;
                ratePerKm = isWithinCity ? 24 : 27;
                break;
            case CarType.Minibus:
                baseFare = 55;
                ratePerKm = isWithinCity ? 20.5 : 23;
                break;
            default:
                throw new InvalidOperationException("Unknown car type.");
        }

        // Calculate base price
        double price = baseFare + (ratePerKm * distance);

        // Apply multipliers
        double multiplier = 1.0;
        if (isPeakHour) multiplier *= 1.2; // Peak hour multiplier
        if (isWeatherConditionBad) multiplier *= 1.3; // Bad weather multiplier
        if (isHighDemand) multiplier *= 1.2; // High demand multiplier

        // Cap multiplier at maximum 1.95
        multiplier = Math.Min(multiplier, 1.95);

        // Apply final multiplier
        return price * multiplier;
    }

    private double DegreesToRadians(double degrees) => degrees * Math.PI / 180;
    private double CalculateDistance(double lat1, double lon1, double lat2, double lon2)
        {
            const double R = 6371; // Radius of Earth in kilometers
            var dLat = DegreesToRadians(lat2 - lat1);
            var dLon = DegreesToRadians(lon2 - lon1);
            var a = Math.Sin(dLat / 2) * Math.Sin(dLat / 2) +
                    Math.Cos(DegreesToRadians(lat1)) * Math.Cos(DegreesToRadians(lat2)) *
                    Math.Sin(dLon / 2) * Math.Sin(dLon / 2);
            var c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
            return R * c;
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
