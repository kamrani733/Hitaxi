using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class TripPromoConfiguration : IEntityTypeConfiguration<TripPromo>
    {
        public void Configure(EntityTypeBuilder<TripPromo> builder)
        {
            // Promo relationship
            builder
                .HasOne(usa => usa.Promo)
                .WithMany() // No reverse navigation property
                .HasForeignKey(usa => usa.PromoId)
                .OnDelete(DeleteBehavior.Restrict);

            // User relationship
            builder
                .HasOne(usa => usa.Trip)
                .WithMany() // No reverse navigation property
                .HasForeignKey(usa => usa.TripId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
