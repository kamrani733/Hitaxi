using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class CancelTripConfiguration : IEntityTypeConfiguration<CancelTrip>
    {
        public void Configure(EntityTypeBuilder<CancelTrip> builder)
        {
            builder
                .HasOne(n => n.Trip) // NotificationSettings belongs to one User
                .WithOne(u => u.CancelTrip) // User has one NotificationSettings
                .HasForeignKey<CancelTrip>(n => n.TripId) // FK on NotificationSettings
                .OnDelete(DeleteBehavior.Cascade); // Ensures NotificationSettings is deleted if User is deleted
        }
    }
}
