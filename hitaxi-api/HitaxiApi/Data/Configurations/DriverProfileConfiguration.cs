using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class DriverProfileConfiguration : IEntityTypeConfiguration<DriverProfile>
    {
        public void Configure(EntityTypeBuilder<DriverProfile> builder)
        {
            builder
                .HasOne(n => n.User) // DriverProfile belongs to one User
                .WithOne(u => u.DriverProfile) // User has one DriverProfile
                .HasForeignKey<DriverProfile>(n => n.UserId) // FK on DriverProfile
                .OnDelete(DeleteBehavior.Cascade); // Ensures DriverProfile is deleted if User is deleted
        }
    }
}
