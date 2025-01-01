using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class CarConfiguration : IEntityTypeConfiguration<Car>
    {
        public void Configure(EntityTypeBuilder<Car> builder)
        {
            builder
                .HasOne(n => n.Trip) // NotificationSettings belongs to one User
                .WithOne(u => u.Car) // User has one NotificationSettings
                .HasForeignKey<Car>(n => n.TripId) // FK on NotificationSettings
                .OnDelete(DeleteBehavior.Cascade); // Ensures NotificationSettings is deleted if User is deleted
        }
    }
}
