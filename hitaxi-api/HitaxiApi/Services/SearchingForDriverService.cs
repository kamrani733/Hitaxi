// IDriverSearchService.cs
using Hangfire;
using HitaxiApi.Data;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

// DriverSearchService.cs
public class DriverSearchService : IDriverSearchService
{
    private readonly IServiceProvider _serviceProvider;
    private readonly ILogger<DriverSearchService> _logger;
    private readonly IBackgroundJobClient _backgroundJob;

    public DriverSearchService(
        IServiceProvider serviceProvider,
        ILogger<DriverSearchService> logger,
        IBackgroundJobClient backgroundJob
    )
    {
        _serviceProvider = serviceProvider;
        _logger = logger;
        _backgroundJob = backgroundJob;
    }

    public async Task StartDriverSearch(string tripId, DateTime searchStartTime)
    {
        using var scope = _serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        if (context.Trips == null || context.TripQuests == null)
            throw new InvalidOperationException("Trips set cannot be null.");
        var trip = await context.Trips.FindAsync(tripId);

        if (trip?.Status != TripStatus.SearchingForDriver)
        {
            _logger.LogWarning("Driver search aborted for trip {TripId}", tripId);
            return;
        }

        // Initial cleanup
        var existingQuests = await context.TripQuests.Where(q => q.TripId == tripId).ToListAsync();

        if (existingQuests.Any())
        {
            context.TripQuests.RemoveRange(existingQuests);
            await context.SaveChangesAsync();
        }
        _logger.LogWarning("Scheduled 5 sec check for deivers");

        // Schedule first processing
        _backgroundJob.Schedule<IDriverSearchService>(
            x => x.ProcessDriverSearch(tripId, searchStartTime),
            TimeSpan.FromSeconds(5)
        );
    }

    public async Task InvalidateAcceptedQuestsAsync(string tripId)
    {
        using var scope = _serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        if (context.TripQuests == null)
            throw new InvalidOperationException("Trips set cannot be null.");

        var quests = await context.TripQuests.Where(q => q.TripId == tripId).ToListAsync();

        foreach (var quest in quests)
        {
            quest.QuestStatus = QuestStatus.NotValid;
        }

        await context.SaveChangesAsync();
    }

    private double DegreesToRadians(double degrees) => degrees * Math.PI / 180;

    private double CalculateDistance(double lat1, double lon1, double lat2, double lon2)
    {
        const double R = 6371; // Radius of Earth in kilometers
        var dLat = DegreesToRadians(lat2 - lat1);
        var dLon = DegreesToRadians(lon2 - lon1);
        var a =
            Math.Sin(dLat / 2) * Math.Sin(dLat / 2)
            + Math.Cos(DegreesToRadians(lat1))
                * Math.Cos(DegreesToRadians(lat2))
                * Math.Sin(dLon / 2)
                * Math.Sin(dLon / 2);
        var c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
        return R * c;
    }

    public async Task<bool> CheckDriverEligibility(User driver, Address userLocation, string tripId)
    {
        using var scope = _serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

        if (context.Trips == null || context.Locations == null || context.DriverProfiles == null)
            throw new InvalidOperationException("Trips set cannot be null.");

        var driverLocation = await context
            .Locations.Where(l => l.UserId == driver.Id)
            .OrderByDescending(l => l.LastUpdatedAt)
            .FirstOrDefaultAsync();

        if (driverLocation == null)
        {
            _logger.LogInformation("❌ Driver {DriverId} has no recent location data", driver.Id);
            return false;
        }

        var distance = CalculateDistance(
            double.Parse(userLocation.Lat),
            double.Parse(userLocation.Lng),
            double.Parse(driverLocation.Lat),
            double.Parse(driverLocation.Lng)
        );

        if (distance > 15)
        {
            _logger.LogInformation(
                "❌ Driver {DriverId} is too far ({Distance:F2} km)",
                driver.Id,
                distance
            );
        }

        // Check active vehicles
        var hasActiveVehicle = await context.DriverProfiles.AnyAsync(dp =>
            dp.UserId == driver.Id && dp.Vehicles.Any(v => v.Status == VehicleStatus.Active)
        );

        if (!hasActiveVehicle)
        {
            _logger.LogInformation(
                "❌ Driver {DriverId} does not have any active vehicles",
                driver.Id
            );
        }

        var isEligible = distance <= 15 && hasActiveVehicle;
        if (isEligible)
        {
            _logger.LogInformation(
                "✅ Driver {DriverId} is eligible (distance: {Distance:F2} km)",
                driver.Id,
                distance
            );
        }

        return isEligible;
    }

    public async Task ProcessDriverSearch(string tripId, DateTime searchStartTime)
    {
        using var scope = _serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        if (context.Trips == null || context.TripQuests == null)
            throw new InvalidOperationException("Trips set cannot be null.");

        var repository = scope.ServiceProvider.GetRequiredService<ITripRepository>();
        // Remove previous quests for this trip before re-searching
        var oldQuests = await context.TripQuests.Where(q => q.TripId == tripId).ToListAsync();
        if (oldQuests.Any())
        {
            context.TripQuests.RemoveRange(oldQuests);
            await context.SaveChangesAsync();
            _logger.LogInformation(
                "🧹 Cleared {Count} old quests for trip {TripId}",
                oldQuests.Count,
                tripId
            );
        }

        var trip = await context
            .Trips.Include(t => t.PickupAddress)
            .FirstOrDefaultAsync(t => t.Id == tripId);

        if (trip?.Status != TripStatus.SearchingForDriver)
        {
            _logger.LogInformation(
                "❌ Search cancelled for trip {TripId}, status: {Status}",
                tripId,
                trip?.Status
            );
            await InvalidateAcceptedQuestsAsync(tripId);
            return;
        }

        if (DateTime.UtcNow > searchStartTime.AddMinutes(3))
        {
            _logger.LogWarning(
                "⏰ Search timed out for trip {TripId}. Changing status to NotFoundDriver.",
                tripId
            );
            trip.Status = TripStatus.NotFoundDriver;
            await InvalidateAcceptedQuestsAsync(tripId);
            await context.SaveChangesAsync();
            return;
        }

        _logger.LogInformation("🔍 Searching for eligible drivers for trip {TripId}", tripId);

        var drivers = await context
            .Users.Include(u => u.DriverProfile)
            .ThenInclude(dp => dp != null ? dp.Vehicles : null)
            .Where(u =>
                u.DriverProfile != null
                && u.IsOnline
                && u.DriverProfile.DriverSubscription != DriverSubscription.NotSubscribed
            )
            .ToListAsync();

        _logger.LogInformation(
            "🧍 Found {DriverCount} online drivers for trip {TripId}",
            drivers.Count,
            tripId
        );

        var sentRequests = new HashSet<string>();
        var userLocation = trip.PickupAddress;

        foreach (var driver in drivers)
        {
            var isEligible = await CheckDriverEligibility(driver, userLocation, tripId);
            _logger.LogInformation(
                "👀 Checking driver {DriverId}. Eligible: {Eligible}",
                driver.Id,
                isEligible
            );

            if (isEligible)
            {
                var quest = new TripQuest
                {
                    TripId = tripId,
                    DriverId = driver.Id,
                    QuestStatus = QuestStatus.Valid,
                };

                context.TripQuests.Add(quest);
                sentRequests.Add(driver.Id);

                _logger.LogInformation(
                    "✅ Added quest for eligible driver {DriverId} on trip {TripId}",
                    driver.Id,
                    tripId
                );
            }
        }

        await context.SaveChangesAsync();

        _logger.LogInformation(
            "📨 Total quests added this round: {QuestCount}",
            sentRequests.Count
        );

        var accepted = await context.Trips.AnyAsync(t =>
            t.Id == tripId && t.Status == TripStatus.InProgress
        );

        if (!accepted)
        {
            _logger.LogInformation(
                "🔁 No driver accepted yet for trip {TripId}. Rescheduling search.",
                tripId
            );
            _backgroundJob.Schedule<IDriverSearchService>(
                x => x.ProcessDriverSearch(tripId, searchStartTime),
                TimeSpan.FromSeconds(5)
            );
        }
        else
        {
            _logger.LogInformation("🎉 A driver has accepted the trip {TripId}!", tripId);
        }
    }
}
