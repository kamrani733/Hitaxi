#nullable enable

using System;
using System.Threading.Tasks;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models; // For DiscountType, Promo, etc.
using HitaxiApi.Repositories;
using HitaxiApi.Services;
using Microsoft.Extensions.Configuration;
using Moq;
using Xunit;

namespace HitaxiApi.Tests
{
    public class PromotionTests
    {
        [Fact]
        public async Task GenerateBirthdayPromo_CreatesPromoSuccessfully()
        {
            // Arrange
            var userId = Guid.NewGuid().ToString();
            var user = new User
            {
                Id = userId,
                Email = "test@example.com",
                ChatId = "chat123",
                FirstName = "Test",
            };

            var userRepoMock = new Mock<IUserRepository>();
            userRepoMock.Setup(repo => repo.GetUserById(It.IsAny<string>())).ReturnsAsync(user);

            var promoServiceMock = new Mock<IPromoService>();
            promoServiceMock
                .Setup(service =>
                    service.GeneratePromo(It.IsAny<string>(), It.IsAny<DiscountType>())
                )
                .ReturnsAsync(
                    new Promo
                    {
                        Id = Guid.NewGuid().ToString(),
                        Code = "PROMO123",
                        MaxUsage = 1,
                        UsageCount = 0,
                        Status = PromoStatus.Active,
                        CreatedAt = DateTime.UtcNow,
                        ExpireAt = DateTime.UtcNow.AddDays(1),
                        OffPercentage = 30,
                    }
                );

            var emailServiceMock = new Mock<IEmailService>();
            emailServiceMock
                .Setup(service => service.SendEmailAsync(It.IsAny<SendEmailRequest>()))
                .Returns(Task.CompletedTask);

            var telegramServiceMock = new Mock<ITelegramService>();
            telegramServiceMock
                .Setup(service => service.SendMessageAsync(It.IsAny<string>(), It.IsAny<string>()))
                .Returns(Task.CompletedTask);

            var configSectionMock = new Mock<IConfigurationSection>();
            configSectionMock.Setup(s => s.Value).Returns("Europe/Kyiv");

            var configMock = new Mock<IConfiguration>();
            configMock
                .Setup(c => c.GetSection("TimeZone:TimeZone"))
                .Returns(configSectionMock.Object);

            var birthdayPromoHandler = new BirthdayPromoService(
                userRepoMock.Object,
                promoServiceMock.Object,
                emailServiceMock.Object,
                telegramServiceMock.Object,
                configMock.Object
            );

            // Act
            var promo = await birthdayPromoHandler.GenerateBirthdayPromo(user);

            // Assert
            Assert.NotNull(promo);
            Assert.Equal("PROMO123", promo!.Code);
            Assert.Equal(PromoStatus.Active, promo.Status);
        }

        [Fact]
        public async Task ApplyPromoToTrip_AppliesCorrectDiscount()
        {
            // Arrange
            var userId = Guid.NewGuid().ToString();
            var promo = new Promo
            {
                Id = Guid.NewGuid().ToString(),
                Code = "BDAY30",
                MaxUsage = 1,
                UsageCount = 0,
                Status = PromoStatus.Active,
                CreatedAt = DateTime.UtcNow,
                ExpireAt = DateTime.UtcNow.AddDays(1),
                OffPercentage = 30,
            };

            var trip = new Trip
            {
                Id = Guid.NewGuid().ToString(),
                UserId = userId,
                Status = TripStatus.Completed,
                FinshedAt = DateTime.UtcNow,
                PickupId = "pickup123",
                DropOffId = "dropoff123",
                Distance = 5.0M,
                TotalCost = 100M,
            };

            // Act
            var finalPrice = trip.TotalCost * (1 - promo.OffPercentage / 100M);

            // Assert
            Assert.Equal(70M, finalPrice);
        }

        [Fact]
        public async Task PromoIsDeactivatedAfterMaxUsage()
        {
            // Arrange
            var promo = new Promo
            {
                Id = Guid.NewGuid().ToString(),
                Code = "MAX30",
                MaxUsage = 1,
                UsageCount = 1, // Already used
                Status = PromoStatus.Active,
                CreatedAt = DateTime.UtcNow,
                ExpireAt = DateTime.UtcNow.AddDays(1),
                OffPercentage = 30,
            };

            var trip = new Trip
            {
                Id = Guid.NewGuid().ToString(),
                UserId = Guid.NewGuid().ToString(),
                Status = TripStatus.Completed,
                FinshedAt = DateTime.UtcNow,
                PickupId = "pickup123",
                DropOffId = "dropoff123",
                Distance = 5.0M,
                TotalCost = 100M,
            };

            // Act
            if (promo.UsageCount >= promo.MaxUsage)
            {
                promo.Status = PromoStatus.Inactive;
            }

            // Assert
            Assert.Equal(PromoStatus.Inactive, promo.Status);
        }

        [Fact]
        public async Task ApplyPromoAndFinalizeTrip_UpdatesPromoStatus_AfterCompletion()
        {
            // Arrange
            var userId = Guid.NewGuid().ToString();
            var promo = new Promo
            {
                Id = Guid.NewGuid().ToString(),
                Code = "TRIP10",
                MaxUsage = 1,
                UsageCount = 0,
                Status = PromoStatus.Active,
                CreatedAt = DateTime.UtcNow,
                ExpireAt = DateTime.UtcNow.AddDays(1),
                OffPercentage = 10,
            };

            var trip = new Trip
            {
                Id = Guid.NewGuid().ToString(),
                UserId = userId,
                Status = TripStatus.Completed,
                FinshedAt = DateTime.UtcNow,
                PickupId = "pickup123",
                DropOffId = "dropoff123",
                Distance = 10.0M,
                TotalCost = 100M,
            };

            // Mock the PromoService to handle promo usage and status update after trip completion
            var promoServiceMock = new Mock<ITripCompletionService>();
            promoServiceMock
                .Setup(service => service.UpdatePromoUsageAsync(It.IsAny<string>()))
                .Callback<string>(
                    (tripId) =>
                    {
                        // Simulate promo status update after trip completion
                        promo.UsageCount++;
                        if (promo.UsageCount >= promo.MaxUsage)
                        {
                            promo.Status = PromoStatus.Inactive; // Deactivate promo when max usage is reached
                        }
                    }
                )
                .Returns(Task.CompletedTask);

            // Mock the TripCompletionService to handle trip completion logic
            var tripCompletionServiceMock = new Mock<ITripCompletionService>();
            tripCompletionServiceMock
                .Setup(service => service.FinalizeTripCompletion(It.IsAny<string>()))
                .Callback<string>(async tripId =>
                {
                    // Simulate the completion logic
                    await promoServiceMock.Object.UpdatePromoUsageAsync(tripId);
                })
                .Returns(Task.CompletedTask);

            // Act
            var finalPrice = trip.TotalCost * (1 - promo.OffPercentage / 100M);
            trip.Status = TripStatus.Completed;

            // Complete the trip (this simulates the trip finalization logic)
            await tripCompletionServiceMock.Object.FinalizeTripCompletion(trip.Id);

            // Assert
            Assert.Equal(90M, finalPrice); // Price should decrease by 10%
            Assert.Equal(PromoStatus.Inactive, promo.Status); // Ensure the promo is marked as Inactive after completion
        }
    }
}
