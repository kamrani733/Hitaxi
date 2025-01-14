using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class DriverReviewConfiguration : IEntityTypeConfiguration<DriverReview>
    {
        public void Configure(EntityTypeBuilder<DriverReview> builder)
        {
            builder
                .HasOne(n => n.Trip) // NotificationSettings belongs to one User
                .WithOne(u => u.DriverReview) // User has one NotificationSettings
                .HasForeignKey<DriverReview>(n => n.TripId) // FK on NotificationSettings
                .OnDelete(DeleteBehavior.Cascade); // Ensures NotificationSettings is deleted if User is deleted
        }
    }
}
