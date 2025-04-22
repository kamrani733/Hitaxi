using System.Globalization;
using HitaxiApi.Data;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using NetTopologySuite.Geometries;
using NetTopologySuite.IO;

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
            return (localTime.Hour >= 7 && localTime.Hour < 9)
                || (localTime.Hour >= 17 && localTime.Hour < 20);
        }

        public async Task<Car?> AddCarToTripAsync(Car car, string tripId)
        {
            if (_context.Cars == null || _context.Trips == null)
                throw new InvalidOperationException("Cars or Trips set cannot be null.");

            var trip = await _context
                .Trips.Include(t => t.Car)
                .Include(t => t.PickupAddress)
                .Include(t => t.DropOffAddress)
                .FirstOrDefaultAsync(t => t.Id == tripId);

            if (trip == null)
                throw new InvalidOperationException("Trip not found.");
            if (trip.Car != null)
                throw new InvalidOperationException("Trip already has a car assigned.");
            if (_context.Cities == null)
                throw new InvalidOperationException("Cities set cannot be null.");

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

        private async Task<bool> AreAddressesWithinCity(Address pickup, Address dropOff)
        {
            if (_context.Cities == null)
                throw new InvalidOperationException("Cities set cannot be null.");

            if (
                string.IsNullOrEmpty(pickup.Lng)
                || string.IsNullOrEmpty(pickup.Lat)
                || string.IsNullOrEmpty(dropOff.Lng)
                || string.IsNullOrEmpty(dropOff.Lat)
            )
            {
                throw new ArgumentException(
                    "Pickup or DropOff coordinates cannot be null or empty."
                );
            }

            var geometryFactory = new GeometryFactory();
            var reader = new GeoJsonReader();

            var cities = await _context.Cities.ToListAsync(); // Get all cities

            foreach (var city in cities)
            {
                if (string.IsNullOrEmpty(city.GeoJson))
                    continue; // Skip if city doesn't have geoJson

                try
                {
                    // Replace keys to be lowercase for consistency
                    var geoJson = city
                        .GeoJson.Replace("\"Type\"", "\"type\"")
                        .Replace("\"Coordinates\"", "\"coordinates\"");
                    Console.WriteLine($"parsing GeoJSON for city {city.Name}");

                    var cityPolygon = reader.Read<Polygon>(geoJson);

                    var pickupPoint = geometryFactory.CreatePoint(
                        new Coordinate(
                            double.Parse(pickup.Lng, CultureInfo.InvariantCulture),
                            double.Parse(pickup.Lat, CultureInfo.InvariantCulture)
                        )
                    );

                    var dropOffPoint = geometryFactory.CreatePoint(
                        new Coordinate(
                            double.Parse(dropOff.Lng, CultureInfo.InvariantCulture),
                            double.Parse(dropOff.Lat, CultureInfo.InvariantCulture)
                        )
                    );

                    if (pickupPoint == null || dropOffPoint == null)
                    {
                        throw new InvalidOperationException(
                            "Invalid pickup or dropoff coordinates."
                        );
                    }

                    // Check if both pickup and dropoff points are inside the current city's polygon
                    var bufferedPolygon = cityPolygon.Buffer(0.01); // Increased buffer size
                    var isPickupInside = bufferedPolygon.Contains(pickupPoint);
                    var isDropOffInside = bufferedPolygon.Contains(dropOffPoint);

                    if (isPickupInside && isDropOffInside)
                    {
                        Console.WriteLine($"Address is within the city.");

                        return true; // Both points are within the same city
                    }
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Error parsing GeoJSON for city {city.Name}: {ex.Message}");
                    // You may want to handle the error, but continue checking other cities.
                }
            }

            // If no city contains both addresses, return false
            return false;
        }

        public double CalculatePrice(
            decimal distance,
            CarType carType,
            bool isWithinCity,
            bool isPeakHour,
            bool isWeatherConditionBad,
            bool isHighDemand
        )
        {
            double baseFare,
                ratePerKm;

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
            double price = baseFare + (ratePerKm * (double)distance);

            // Apply multipliers
            double multiplier = 1.0;
            if (isPeakHour)
                multiplier *= 1.2; // Peak hour multiplier
            if (isWeatherConditionBad)
                multiplier *= 1.3; // Bad weather multiplier
            if (isHighDemand)
                multiplier *= 1.2; // High demand multiplier

            // Cap multiplier at maximum 1.95
            multiplier = Math.Min(multiplier, 1.95);

            // Apply final multiplier
            return price * multiplier;
        }

        public async Task<Car?> GetCarByTripIdAsync(string id)
        {
            if (_context.Cars == null)
                throw new InvalidOperationException("Cars set cannot be null.");

            return await _context.Cars.Include(c => c.Trip).FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<Car?> GetCarByIdAsync(string carId)
        {
            if (_context.Cars == null)
                throw new InvalidOperationException("Cars set cannot be null.");

            return await _context.Cars.FirstOrDefaultAsync(c => c.Id == carId);
        }

        public async Task<PriceResponse?> GetPrices(string tripId)
        {
            if (_context.Cars == null || _context.Trips == null)
                throw new InvalidOperationException("Cars or Trips set cannot be null.");

            var trip = await _context
                .Trips.Include(t => t.Car)
                .Include(t => t.PickupAddress)
                .Include(t => t.DropOffAddress)
                .FirstOrDefaultAsync(t => t.Id == tripId);

            if (trip == null)
                throw new InvalidOperationException("Trip not found.");
            if (_context.Cities == null)
                throw new InvalidOperationException("Cities set cannot be null.");

            // Check if pickup address is within city
            var isWithinCity = await AreAddressesWithinCity(
                trip.PickupAddress,
                trip.DropOffAddress
            );

            // Convert trip time to Kyiv timezone
            var tripTime = TimeZoneInfo.ConvertTimeFromUtc(
                trip.CreatedAt,
                TimeZoneInfo.FindSystemTimeZoneById("Europe/Kiev")
            );
            var isPeakHour = IsPeakHour(tripTime);

            // Calculate price for each car type
            var distance = trip.Distance;
            var isWeatherConditionBad = false; // Placeholder, modify based on actual weather condition
            var isHighDemand = false; // Placeholder since demand calculation is not implemented

            var standardPrice = CalculatePrice(
                distance,
                CarType.Standard,
                isWithinCity,
                isPeakHour,
                isWeatherConditionBad,
                isHighDemand
            );
            var comfortPrice = CalculatePrice(
                distance,
                CarType.Comfort,
                isWithinCity,
                isPeakHour,
                isWeatherConditionBad,
                isHighDemand
            );
            var businessPrice = CalculatePrice(
                distance,
                CarType.Business,
                isWithinCity,
                isPeakHour,
                isWeatherConditionBad,
                isHighDemand
            );
            var minibusPrice = CalculatePrice(
                distance,
                CarType.Minibus,
                isWithinCity,
                isPeakHour,
                isWeatherConditionBad,
                isHighDemand
            );

            // Return a PriceResponse with all the prices
            return new PriceResponse
            {
                TripId = tripId,
                Standard = (decimal)standardPrice,
                Comfort = (decimal)comfortPrice,
                Business = (decimal)businessPrice,
                Minibus = (decimal)minibusPrice,
            };
        }
    }
}
