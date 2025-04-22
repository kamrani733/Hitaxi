// Services/BirthdayPromoService.cs
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.Extensions.Options;

public class BirthdayPromoService : IBirthdayPromoService
{
    private readonly IUserRepository _userRepo;
    private readonly IPromoService _promoService;
    private readonly IEmailService _emailService;
    private readonly ITelegramService _telegramService;
    private readonly TimeZoneInfo _kyivTimeZone;

    public BirthdayPromoService(
        IUserRepository userRepo,
        IPromoService promoService,
        IEmailService emailService,
        ITelegramService telegramService,
        IConfiguration configuration
    )
    {
        _userRepo = userRepo;
        _promoService = promoService;
        _emailService = emailService;
        _telegramService = telegramService;
        var timeZoneSetting = configuration.GetSection("TimeZone:TimeZone");
        var timeZoneValue = timeZoneSetting.Value;

        if (string.IsNullOrEmpty(timeZoneValue))
        {
            throw new ArgumentNullException("TimeZone", "TimeZone configuration is missing.");
        }

        _kyivTimeZone = TimeZoneInfo.FindSystemTimeZoneById(timeZoneValue);
    }

    public async Task CheckAndGenerateBirthdayPromosAsync()
    {
        // Get current time in Kyiv timezone
        var kyivNow = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, _kyivTimeZone);
        var users = await _userRepo.GetUsersByBirthday(kyivNow.Month, kyivNow.Day);

        foreach (var user in users)
        {
            // Handle February 29th birthdays for non-leap years
            if (ShouldAdjustLeapYearBirthday(user.DateOfBirth, kyivNow))
            {
                if (kyivNow.Month != 3 || kyivNow.Day != 1)
                    continue;
            }

            if (await _promoService.HasActiveBirthdayPromo(user.Id, kyivNow.Year))
                continue;

            var promo = await GenerateBirthdayPromo(user);
            await SendBirthdayNotifications(user, promo);
        }
    }

    private bool ShouldAdjustLeapYearBirthday(DateTime? birthDate, DateTime kyivTime)
    {
        return birthDate.HasValue
            && birthDate.Value.Month == 2
            && birthDate.Value.Day == 29
            && !DateTime.IsLeapYear(kyivTime.Year);
    }

    public async Task<Promo> GenerateBirthdayPromo(User user)
    {
        var promo = await _promoService.GeneratePromo(user.Id, DiscountType.BirthDay);
        if (promo == null)
        {
            throw new InvalidOperationException("Failed to generate a birthday promo.");
        }
        return promo;
    }

    private async Task SendBirthdayNotifications(User user, Promo promo)
    {
        var emailBody =
            $@"
        <h1>Happy Birthday {user.FirstName}! 🎉</h1>
        <p>Enjoy 30% off your next ride with code: <strong>{promo.Code}</strong></p>
        <p>Valid until: {promo.ExpireAt:yyyy-MM-dd HH:mm} (Kyiv time)</p>";

        await _emailService.SendEmailAsync(
            new SendEmailRequest
            {
                To = user.Email ?? throw new ArgumentNullException(nameof(user.Email)),
                Subject = "🎂 Happy Birthday from HiTaxi!",
                Body = emailBody,
            }
        );

        var tgMessage = $"🎉 Happy Birthday! Use the code {promo.Code} to get a 30% discount!";
        if (!string.IsNullOrEmpty(user.ChatId))
        {
            await _telegramService.SendMessageAsync(user.ChatId, tgMessage);
        }
        if (!string.IsNullOrEmpty(user.ChatId))
        {
            await _telegramService.SendMessageAsync(user.ChatId, tgMessage);
        }
    }
}
