using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class TripConfiguration : IEntityTypeConfiguration<Trip>
    {
    public void Configure(EntityTypeBuilder<Trip> builder)
        {
            // Driver and User
            builder
                .HasOne(c => c.Driver)
                .WithMany(u => u.TripsAsDriver)
                .HasForeignKey(c => c.DriverId)
                .OnDelete(DeleteBehavior.Restrict);

            builder
                .HasOne(c => c.User)
                .WithMany(u => u.TripsAsUser)
                .HasForeignKey(c => c.UserId)
                .OnDelete(DeleteBehavior.Restrict);
            
            // Drop off Address
            builder
                .HasOne(c => c.DropOffAddress)
                .WithMany(u => u.AddressAsDropoff) // Change to WithMany
                .HasForeignKey(c => c.DropOffId)
                .OnDelete(DeleteBehavior.Restrict);

            builder
                .HasOne(c => c.PickupAddress)
                .WithMany(u => u.AddressAsPickup) // Change to WithMany
                .HasForeignKey(c => c.PickupId)
                .OnDelete(DeleteBehavior.Restrict);

        }
        
    }
}
