using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class UserReviewConfiguration : IEntityTypeConfiguration<UserReview>
    {
        public void Configure(EntityTypeBuilder<UserReview> builder)
        {
            builder
                .HasOne(n => n.Trip) // NotificationSettings belongs to one User
                .WithOne(u => u.UserReview) // User has one NotificationSettings
                .HasForeignKey<UserReview>(n => n.TripId) // FK on NotificationSettings
                .OnDelete(DeleteBehavior.Cascade); // Ensures NotificationSettings is deleted if User is deleted
        }
    }
}
