using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class UserPromoConfiguration : IEntityTypeConfiguration<UserPromo>
    {
        public void Configure(EntityTypeBuilder<UserPromo> builder)
        {
            // Promo relationship
            builder
                .HasOne(usa => usa.Promo)
                .WithMany() // No reverse navigation property
                .HasForeignKey(usa => usa.PromoId)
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
