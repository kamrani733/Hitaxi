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

public class PromotionTests
{
    private readonly DbContextOptions<ApplicationDbContext> _dbContextOptions;
    private readonly ITestOutputHelper _output;

    public PromotionTests(ITestOutputHelper output)
    {
        _output = output;

        _dbContextOptions = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString()) // Use an in-memory database
            .Options;
    }

    [Fact]
    public async Task ShouldGenerateBirthdayPromo_IfNoExistingPromo()
    {
        using var context = new ApplicationDbContext(_dbContextOptions);
        var userRepo = new FakeUserRepo(context); // Create a fake/mock repo
        var promoService = new FakePromoService(context); // Same here
        var emailService = new FakeEmailService();
        var telegramService = new FakeTelegramService();

        var service = new BirthdayPromoService(
            userRepo,
            promoService,
            emailService,
            telegramService
        );

        var user = new User
        {
            Id = Guid.NewGuid().ToString(),
            FirstName = "Test",
            Email = "test@example.com",
            DateOfBirth = DateTime.UtcNow.Date,
        };
        await context.Users.AddAsync(user);
        await context.SaveChangesAsync();

        await service.CheckAndGenerateBirthdayPromosAsync();

        var promo = await context.Promos.FirstOrDefaultAsync(p => p.UserId == user.Id);
        Assert.NotNull(promo);
        Assert.Equal(DiscountType.BirthDay, promo.Type);
    }

    [Fact]
    public async Task ShouldInvalidatePromo_AfterTripCompletion()
    {
        using var context = new ApplicationDbContext(_dbContextOptions);
        var promo = new Promo
        {
            Id = Guid.NewGuid().ToString(),
            Code = "BIRTH30",
            UsageCount = 0,
            MaxUsage = 1,
            Status = PromoStatus.Active,
        };
        var user = new User { Id = "user1", Email = "test@domain.com" };
        var trip = new Trip
        {
            Id = "trip1",
            UserId = "user1",
            Status = TripStatus.Completed,
        };

        await context.Users.AddAsync(user);
        await context.Promos.AddAsync(promo);
        await context.Trips.AddAsync(trip);
        await context.TripPromos.AddAsync(new TripPromo { TripId = trip.Id, PromoId = promo.Id });
        await context.SaveChangesAsync();

        var tripService = new TripCompletionService(
            context,
            new DummyPromoService(),
            new DummyEmailService(),
            new DummyTelegramService(),
            new DummyUserService()
        );

        await tripService.FinalizeTripCompletion(trip.Id);

        var updatedPromo = await context.Promos.FirstAsync(p => p.Id == promo.Id);
        Assert.Equal(PromoStatus.Inactive, updatedPromo.Status);
        Assert.Equal(1, updatedPromo.UsageCount);
    }
}
