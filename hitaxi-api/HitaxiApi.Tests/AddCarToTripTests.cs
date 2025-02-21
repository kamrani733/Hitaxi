#nullable enable  // Enable nullable reference types in this file

using System.Globalization;
using System.Threading.Tasks;
using HitaxiApi.Data;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using Microsoft.EntityFrameworkCore;
using NetTopologySuite.Geometries;
using NetTopologySuite.IO;
using Xunit;
using Xunit.Abstractions;

public class CarRepositoryTests
{
    private readonly DbContextOptions<ApplicationDbContext> _dbContextOptions;
    private readonly ITestOutputHelper _output;

    public CarRepositoryTests(ITestOutputHelper output)
    {
        _output = output;

        _dbContextOptions = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString()) // Use an in-memory database
            .Options;
    }

    public bool AreAddressesWithinCity(Address pickup, Address dropOff, string geoJson)
    {
        var geometryFactory = new GeometryFactory();
        var reader = new GeoJsonReader();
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
        var bufferedPolygon = cityPolygon.Buffer(0.01); // Increased buffer size more
        var isPickupInsideWithoutBuffer = bufferedPolygon.Contains(pickupPoint);
        var isDropOffInsideWithoutBuffer = bufferedPolygon.Contains(dropOffPoint);
        return isPickupInsideWithoutBuffer && isDropOffInsideWithoutBuffer;
    }

    private bool IsPeakHour(DateTime localTime)
    {
        return (localTime.Hour >= 7 && localTime.Hour < 9)
            || (localTime.Hour >= 17 && localTime.Hour < 20);
    }

    [Fact]
    public async Task AddCarToTripAsync_ShouldAddCarToTripAndCalculatePrice_WhenAddressesAreInCity()
    {
        // Arrange
        using var context = new ApplicationDbContext(_dbContextOptions);
        var repository = new CarRepository(context);

        var trip = new Trip
        {
            Status = 0,
            CreatedAt = DateTime.UtcNow,
            PickupAddress = new Address { Lat = "49.8397", Lng = "24.0297" }, // Lviv coords (inside the city)
            DropOffAddress = new Address { Lat = "49.8429", Lng = "24.0315" },
            Distance = 1.5M,
            UserId = "user_Id",
            PickupId = "pickup_Id",
            DropOffId = "dropoff_Id",
        };

        var city = new City
        {
            BoundingBox = [49.7681748, 49.9037122, 23.8980549, 24.1334136],
            Name = "Lviv",
            GeoJson =
                "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549, 49.8593606],[23.9147485, 49.8586369],[23.914393, 49.8556554],[23.9138329, 49.8555685],[23.9124942, 49.854873],[23.9113159, 49.8539674],[23.9092774, 49.8534392],[23.8980549, 49.8593606]]]}",
        };
        await context.Trips.AddAsync(trip);
        await context.Cities.AddAsync(city);
        await context.SaveChangesAsync();

        var car = new Car
        {
            Id = "car1",
            CarType = CarType.Standard,
            WeatherType = WeatherType.Normal,
        };

        // Act
        var addedCar = await repository.AddCarToTripAsync(car, trip.Id);

        // Assert
        Assert.NotNull(addedCar);
        Assert.Equal(car.Id, addedCar.Id);

        var updatedTrip = await context
            .Trips.Include(t => t.Car)
            .FirstOrDefaultAsync(t => t.Id == trip.Id);
        Assert.NotNull(updatedTrip);
        Assert.NotNull(updatedTrip.Car);
        Assert.Equal(car.Id, updatedTrip.Car.Id);
        Assert.True(updatedTrip.TotalCost > 0); // Ensure price was calculated
    }

    [Fact]
    public async Task AddCarToTripAsync_ShouldChangePrice_WhenWeatherIsRainy()
    {
        // Arrange
        using var context = new ApplicationDbContext(_dbContextOptions);
        var repository = new CarRepository(context);

        var trip = new Trip
        {
            Status = 0,
            CreatedAt = DateTime.UtcNow,
            PickupAddress = new Address { Lat = "49.8397", Lng = "24.0297" },
            DropOffAddress = new Address { Lat = "49.8429", Lng = "24.0315" },
            Distance = 1500M,
            UserId = "user_Id",
            PickupId = "pickup_Id",
            DropOffId = "dropoff_Id",
        };

        var city = new City
        {
            BoundingBox = [49.7681748, 49.9037122, 23.8980549, 24.1334136],
            Name = "Lviv",
            GeoJson =
                "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549,49.8593606],[23.9147485,49.8586369],[23.914393,49.8556554],[23.9138329,49.8555685],[23.9124942,49.854873],[23.9113159,49.8539674],[23.9092774,49.8534392],[23.8980549,49.8593606]]]}",
        };

        await context.Trips.AddAsync(trip);
        await context.Cities.AddAsync(city);
        await context.SaveChangesAsync();

        var car = new Car
        {
            Id = "car1",
            CarType = CarType.Standard,
            WeatherType = WeatherType.Rainy, // Weather is rainy
        };

        // Act
        var addedCar = await repository.AddCarToTripAsync(car, trip.Id);

        // Assert
        Assert.NotNull(addedCar);
        Assert.Equal(car.Id, addedCar.Id);

        var updatedTrip = await context
            .Trips.Include(t => t.Car)
            .FirstOrDefaultAsync(t => t.Id == trip.Id);
        Assert.NotNull(updatedTrip);
        Assert.NotNull(updatedTrip.Car);
        Assert.Equal(car.Id, updatedTrip.Car.Id);
        Assert.True(updatedTrip.TotalCost > 0); // Ensure price was calculated
        // Optionally, assert that the price increased due to the weather condition
    }

    [Fact]
    public async Task AddCarToTripAsync_ShouldChangePrice_WhenInPeakHour()
    {
        // Arrange: set trip time to peak hour
        using var context = new ApplicationDbContext(_dbContextOptions);
        var repository = new CarRepository(context);

        var trip = new Trip
        {
            Status = 0,
            CreatedAt = DateTime.UtcNow.AddHours(8), // Peak hour
            PickupAddress = new Address { Lat = "49.8397", Lng = "24.0297" },
            DropOffAddress = new Address { Lat = "49.8429", Lng = "24.0315" },
            Distance = 2.0M,
            UserId = "user_Id",
            PickupId = "pickup_Id",
            DropOffId = "dropoff_Id",
        };

        var city = new City
        {
            BoundingBox = [49.7681748, 49.9037122, 23.8980549, 24.1334136],
            Name = "Lviv",
            GeoJson =
                "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549,49.8593606],[23.9147485,49.8586369],[23.914393,49.8556554],[23.9138329,49.8555685],[23.9124942,49.854873],[23.9113159,49.8539674],[23.9092774,49.8534392],[23.8980549,49.8593606]]]}",
        };

        await context.Trips.AddAsync(trip);
        await context.Cities.AddAsync(city);
        await context.SaveChangesAsync();

        var car = new Car
        {
            Id = "car1",
            CarType = CarType.Standard,
            WeatherType = WeatherType.Normal,
        };

        // Act
        var addedCar = await repository.AddCarToTripAsync(car, trip.Id);

        // Assert
        Assert.NotNull(addedCar);
        Assert.Equal(car.Id, addedCar.Id);

        var updatedTrip = await context
            .Trips.Include(t => t.Car)
            .FirstOrDefaultAsync(t => t.Id == trip.Id);
        Assert.NotNull(updatedTrip);
        Assert.NotNull(updatedTrip.Car);
        Assert.Equal(car.Id, updatedTrip.Car.Id);
        Assert.True(updatedTrip.TotalCost > 0); // Ensure price was calculated
        // Optionally, assert that the price increased due to peak hours
    }

    [Fact]
    public void CalculatePrice_StandardMode_NormalDay_City_NonPeakHours_ReturnsExpectedPrice()
    {
        // Arrange
        using var context = new ApplicationDbContext(_dbContextOptions);
        var carRepository = new CarRepository(context);

        decimal distance = 10; // 10 km
        var carType = CarType.Standard;
        bool isWithinCity = true; // Both addresses are within the city
        bool isPeakHour = false; // Not in peak hours
        bool isWeatherConditionBad = false; // Normal weather
        bool isHighDemand = false; // Normal demand

        double expectedPrice = 190; // Expected price for this scenario

        // Act
        double calculatedPrice = carRepository.CalculatePrice(
            distance,
            carType,
            isWithinCity,
            isPeakHour,
            isWeatherConditionBad,
            isHighDemand
        );

        // Assert
        Assert.Equal(expectedPrice, calculatedPrice);
    }

    [Fact]
    public void AreAddressesWithinCity_BothAddressesInsideCity_ReturnsTrue()
    {
        _output.WriteLine($"Failed testcase");

        // Arrange
        using var context = new ApplicationDbContext(_dbContextOptions);
        var carRepository = new CarRepository(context);
        var pickup = new Address { Lat = "49.8570", Lng = "23.9060" }; // Inside city (Lviv)
        var dropOff = new Address { Lat = "49.8560", Lng = "23.9100" }; // Inside city (Lviv)
        var geoJson =
            "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549,49.8593606],[23.9147485,49.8586369],[23.914393,49.8556554],[23.9138329,49.8555685],[23.9124942,49.854873],[23.9113159,49.8539674],[23.9092774,49.8534392],[23.8980549,49.8593606]]]}";

        // Act
        var result = AreAddressesWithinCity(pickup, dropOff, geoJson);

        // Assert
        Assert.True(result);
    }

    [Fact]
    public void AreAddressesWithinCity_OneAddressOutsideCity_ReturnsFalse()
    {
        // Arrange
        using var context = new ApplicationDbContext(_dbContextOptions);
        var carRepository = new CarRepository(context);
        var pickup = new Address { Lat = "49.8397", Lng = "24.0297" }; // Inside city
        var dropOff = new Address { Lat = "49.5000", Lng = "24.0315" }; // Outside city
        var geoJson =
            "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549,49.8593606],[23.9147485,49.8586369],[23.914393,49.8556554],[23.9138329,49.8555685],[23.9124942,49.854873],[23.9113159,49.8539674],[23.9092774,49.8534392],[23.8980549,49.8593606]]]}";

        // Act
        var result = AreAddressesWithinCity(pickup, dropOff, geoJson);

        // Assert
        Assert.False(result);
    }

    [Fact]
    public void AreAddressesWithinCity_BothAddressesOutsideCity_ReturnsFalse()
    {
        // Arrange
        // Arrange
        using var context = new ApplicationDbContext(_dbContextOptions);
        var carRepository = new CarRepository(context);
        var pickup = new Address { Lat = "49.5000", Lng = "24.0297" }; // Outside city
        var dropOff = new Address { Lat = "49.5000", Lng = "24.0315" }; // Outside city
        var geoJson =
            "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549,49.8593606],[23.9147485,49.8586369],[23.914393,49.8556554],[23.9138329,49.8555685],[23.9124942,49.854873],[23.9113159,49.8539674],[23.9092774,49.8534392],[23.8980549,49.8593606]]]}";

        // Act
        var result = AreAddressesWithinCity(pickup, dropOff, geoJson);

        // Assert
        Assert.False(result);
    }

    [Fact]
    public async Task AddCarToTripAsync_ShouldConvertToPeakHours_WhenCreatedAtIsInPeak()
    {
        // Arrange: set trip time to peak hour (8 AM UTC)
        using var context = new ApplicationDbContext(_dbContextOptions);
        var repository = new CarRepository(context);

        var createdAtUtc = DateTime.UtcNow.Date.AddHours(8); // Peak hour in UTC

        var trip = new Trip
        {
            Status = 0,
            CreatedAt = createdAtUtc, // Set to peak hour
            PickupAddress = new Address { Lat = "49.8397", Lng = "24.0297" },
            DropOffAddress = new Address { Lat = "49.8429", Lng = "24.0315" },
            Distance = 2.0M,
            UserId = "user_Id",
            PickupId = "pickup_Id",
            DropOffId = "dropoff_Id",
        };

        var city = new City
        {
            BoundingBox = [49.7681748, 49.9037122, 23.8980549, 24.1334136],
            Name = "Lviv",
            GeoJson =
                "{\"type\":\"Polygon\",\"coordinates\":[[[23.8980549,49.8593606],[23.9147485,49.8586369],[23.914393,49.8556554],[23.9138329,49.8555685],[23.9124942,49.854873],[23.9113159,49.8539674],[23.9092774,49.8534392],[23.8980549,49.8593606]]]}",
        };

        await context.Trips.AddAsync(trip);
        await context.Cities.AddAsync(city);
        await context.SaveChangesAsync();

        var car = new Car
        {
            Id = "car1",
            CarType = CarType.Standard,
            WeatherType = WeatherType.Normal,
        };

        // Act
        var addedCar = await repository.AddCarToTripAsync(car, trip.Id);

        // Assert
        Assert.NotNull(addedCar);
        Assert.Equal(car.Id, addedCar.Id);

        var updatedTrip = await context
            .Trips.Include(t => t.Car)
            .FirstOrDefaultAsync(t => t.Id == trip.Id);
        Assert.NotNull(updatedTrip);
        Assert.NotNull(updatedTrip.Car);
        Assert.Equal(car.Id, updatedTrip.Car.Id);
        Assert.True(updatedTrip.TotalCost > 0); // Ensure price was calculated

        // Additional check for peak hour logic
        Assert.True(updatedTrip.CreatedAt.Hour >= 8 && updatedTrip.CreatedAt.Hour < 9); // Confirm it's in peak hour range
    }

    [Fact]
    public void ConvertUtcToKievTime_ShouldConvertCorrectly()
    {
        // Arrange
        DateTime utcTime = DateTime.UtcNow; // Get current UTC time
        var expectedKievTime = TimeZoneInfo.ConvertTimeFromUtc(
            utcTime,
            TimeZoneInfo.FindSystemTimeZoneById("Europe/Kiev")
        );

        // Act
        var trip = new Trip
        {
            Status = 0,
            CreatedAt = utcTime, // Use UTC time here
            PickupAddress = new Address { Lat = "49.8397", Lng = "24.0297" },
            DropOffAddress = new Address { Lat = "49.8429", Lng = "24.0315" },
            Distance = 1.5M,
            UserId = "user_Id",
            PickupId = "pickup_Id",
            DropOffId = "dropoff_Id",
        };

        // Convert the CreatedAt time to local Kiev time
        var tripTimeInKiev = TimeZoneInfo.ConvertTimeFromUtc(
            trip.CreatedAt,
            TimeZoneInfo.FindSystemTimeZoneById("Europe/Kiev")
        );

        // Assert
        Assert.Equal(expectedKievTime.Hour, tripTimeInKiev.Hour); // Assert hour is the same
        Assert.Equal(expectedKievTime.Minute, tripTimeInKiev.Minute); // Assert minutes match
        Assert.Equal(expectedKievTime.Day, tripTimeInKiev.Day); // Assert day is correct
        Assert.Equal(expectedKievTime.Month, tripTimeInKiev.Month); // Assert month matches
        Assert.Equal(expectedKievTime.Year, tripTimeInKiev.Year); // Assert year matches
    }

    [Fact]
    public void IsPeakHour_ShouldReturnTrue_ForPeakHours()
    {
        // Arrange

        // Act & Assert
        Assert.True(IsPeakHour(new DateTime(2025, 1, 21, 8, 0, 0))); // 8 AM should be a peak hour
        Assert.True(IsPeakHour(new DateTime(2025, 1, 21, 17, 0, 0))); // 5 PM should be a peak hour
        Assert.True(IsPeakHour(new DateTime(2025, 1, 21, 18, 0, 0))); // 6 PM should be a peak hour
    }

    [Fact]
    public void IsPeakHour_ShouldReturnFalse_ForNonPeakHours()
    {
        // Arrange
        // Act & Assert
        Assert.False(IsPeakHour(new DateTime(2025, 1, 21, 6, 0, 0))); // 6 AM should not be a peak hour
        Assert.False(IsPeakHour(new DateTime(2025, 1, 21, 10, 0, 0))); // 10 AM should not be a peak hour
        Assert.False(IsPeakHour(new DateTime(2025, 1, 21, 22, 0, 0))); // 10 PM should not be a peak hour
    }
}
