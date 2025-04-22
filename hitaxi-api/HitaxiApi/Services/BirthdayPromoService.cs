// Services/BirthdayPromoService.cs
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Services;

public class BirthdayPromoService : IBirthdayPromoService
{
    private readonly IUserRepository _userRepo;
    private readonly IPromoService _promoService;
    private readonly IEmailService _emailService;
    private readonly ITelegramService _telegramService;

    public BirthdayPromoService(
        IUserRepository userRepo,
        IPromoService promoService,
        IEmailService emailService,
        ITelegramService telegramService
    )
    {
        _userRepo = userRepo;
        _promoService = promoService;
        _emailService = emailService;
        _telegramService = telegramService;
    }

    public async Task CheckAndGenerateBirthdayPromosAsync()
    {
        var today = DateTime.UtcNow;
        var users = await _userRepo.GetUsersByBirthday(today.Month, today.Day);

        foreach (var user in users)
        {
            // Handle February 29th birthdays
            if (
                user.DateOfBirth.HasValue
                && user.DateOfBirth.Value.Month == 2
                && user.DateOfBirth.Value.Day == 29
                && !DateTime.IsLeapYear(today.Year)
            )
            {
                if (today.Month != 3 || today.Day != 1)
                    continue;
            }

            var hasPromo = await _promoService.HasActiveBirthdayPromo(user.Id, today.Year);
            if (hasPromo)
                continue;

            var promo = await _promoService.GeneratePromo(user.Id, DiscountType.BirthDay);
            if (promo != null)
            {
                await SendBirthdayNotifications(user, promo);
            }
        }
    }

    private async Task SendBirthdayNotifications(User user, Promo promo)
    {
        var emailBody =
            $@"
            <h1>Happy Birthday {user.FirstName}! 🎉</h1>
            <p>Enjoy 30% off your next ride with code: <strong>{promo.Code}</strong></p>
            <p>This code will expire 📅 in 1 day.</p>";

        await _emailService.SendEmailAsync(
            new SendEmailRequest
            {
                To =
                    user.Email
                    ?? throw new ArgumentNullException(
                        nameof(user.Email),
                        "User email cannot be null"
                    ),
                Subject = "🎂 Happy Birthday from HiTaxi!",
                Body = emailBody,
            }
        );

        var tgMessage = $"🎉 Happy Birthday! Use code {promo.Code} for 30% off!";
        if (!string.IsNullOrEmpty(user.ChatId))
        {
            await _telegramService.SendMessageAsync(user.ChatId, tgMessage);
        }
    }
}
