using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class UserSavedAddressConfiguration : IEntityTypeConfiguration<UserSavedAddress>
    {
        public void Configure(EntityTypeBuilder<UserSavedAddress> builder)
        {
            // Address relationship
            builder
                .HasOne(usa => usa.Address)
                .WithMany() // No reverse navigation property
                .HasForeignKey(usa => usa.AddressId)
                .OnDelete(DeleteBehavior.Cascade);

            // User relationship
            builder
                .HasOne(usa => usa.User)
                .WithMany() // No reverse navigation property
                .HasForeignKey(usa => usa.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
