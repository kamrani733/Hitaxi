// Services/TripCompletionService.cs
using HitaxiApi.Data;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

public class TripCompletionService : ITripCompletionService
{
    private readonly ApplicationDbContext _context;
    private readonly IPromoService _promoService;
    private readonly IEmailService _emailService;
    private readonly ITelegramService _telegramService;
    private readonly IUserService _userService;

    public TripCompletionService(
        ApplicationDbContext context,
        IPromoService promoService,
        IEmailService emailService,
        ITelegramService telegramService,
        IUserService userService
    )
    {
        _context = context;
        _promoService = promoService;
        _emailService = emailService;
        _telegramService = telegramService;
        _userService = userService;
    }

    public async Task UpdatePromoUsageAsync(string tripId)
    {
        if (_context.TripPromos == null || _context.Promos == null)
            throw new InvalidOperationException("Database sets cannot be null.");

        // Fetch related TripPromos and their associated Promos in one query.
        var tripPromosWithDetails = await _context
            .TripPromos.Where(tp => tp.TripId == tripId)
            .Join(
                _context.Promos,
                tp => tp.PromoId,
                p => p.Id,
                (tp, p) => new { TripPromo = tp, Promo = p }
            )
            .ToListAsync();

        if (tripPromosWithDetails.Count == 0)
            return; // No promos to update.

        foreach (var item in tripPromosWithDetails)
        {
            item.Promo.UsageCount += 1; // Increment usage count in-memory.
            // Deactivate promo if reached max usage
            if (item.Promo.UsageCount >= item.Promo.MaxUsage)
            {
                item.Promo.Status = PromoStatus.Inactive;
            }
        }

        // Save changes in batch to reduce database hits.
        await _context.SaveChangesAsync();
    }

    public async Task FinalizeTripCompletion(string tripId)
    {
        if (_context.Trips == null || _context.DriverProfiles == null)
            throw new InvalidOperationException("Trips set cannot be null.");
        var trip = await _context
            .Trips.Include(t => t.User)
            .Include(t => t.Driver)
            .FirstAsync(t => t.Id == tripId);

        // Ensure the user's email is available
        if (trip.User == null || string.IsNullOrEmpty(trip.User.Email))
            throw new InvalidOperationException("User or User email cannot be null.");

        // Retrieve the driver profile using the DriverId from the trip
        var driverProfile = await _context.DriverProfiles.FirstOrDefaultAsync(dp =>
            dp.UserId == trip.DriverId
        );
        if (driverProfile == null)
            throw new KeyNotFoundException("Driver profile not found.");

        // 1. Update driver stats
        driverProfile.NumTrips++;
        _context.DriverProfiles.Update(driverProfile);

        // 2. Handle promotions
        await ProcessDailyPromo(trip.UserId, trip.User.Email);
        await UpdatePromoUsageAsync(tripId);

        // 3. Finalize trip status
        trip.Status = TripStatus.Completed;
        _context.Trips.Update(trip);

        await _context.SaveChangesAsync();
    }

    private async Task ProcessDailyPromo(string userId, string email)
    {
        if (_context.Trips == null)
            throw new InvalidOperationException("Trips set cannot be null.");
        var completedToday = await _context.Trips.CountAsync(t =>
            t.UserId == userId
            && t.Status == TripStatus.Completed
            && t.FinshedAt == DateTime.UtcNow.Date
        );

        if (completedToday >= 1)
        {
            var promo = await _promoService.GeneratePromo(userId, DiscountType.MoreOneTripInADay);
            var user = await _userService.GetUserById(userId);
            var tgMessage =
                $" Congradualtion! You had one amazing trip with us toady. use This Promo code on your next trip within next 24 hours {promo.Code} for 10% off!";
            if (user != null && user.Email != null)
                await _emailService.SendDailyPromoNotification(promo, user.Email);
            if (user != null && user.ChatId != null)
                await _telegramService.SendMessageAsync(user.ChatId, tgMessage);
        }
    }
}
