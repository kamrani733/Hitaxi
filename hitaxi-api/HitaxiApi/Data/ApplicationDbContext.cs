using HitaxiApi.Helper;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Data
{
    public class ApplicationDbContext : IdentityDbContext<User>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options) { }

        public DbSet<RefreshToken>? RefreshTokens { get; set; }

        public DbSet<Address>? Addresses { get; set; }
        public DbSet<UserSavedAddress>? UserSavedAddresses { get; set; }
        public DbSet<PaymentMethod>? PaymentMethods { get; set; } // Added
        public DbSet<Card>? Cards { get; set; } // Added
        public DbSet<FAQ>? FAQs { get; set; }
        public DbSet<Message>? Messages { get; set; }
        public DbSet<Conversation>? Conversations { get; set; }
        public DbSet<PrivacyPolicy>? PrivacyPolicies { get; set; }
        public DbSet<Notification>? Notifications { get; set; }
        public DbSet<NotificationSetting>? NotificationSettings { get; set; }
        public DbSet<TripQuest>? TripQuests { get; set; }
        public DbSet<CancelTrip>? CancelTrips { get; set; }
        public DbSet<DriverReview>? DriverReviews { get; set; }
        public DbSet<UserReview>? UserReviews { get; set; }
        public DbSet<InviteFriend>? InviteFriends { get; set; }
        public DbSet<Promo>? Promos { get; set; }
        public DbSet<Car>? Cars { get; set; }
        public DbSet<Trip>? Trips { get; set; }
        public DbSet<UserPromo>? UserPromos { get; set; }
        public DbSet<TripPromo>? TripPromos { get; set; }
        public DbSet<DriverProfile>? DriverProfiles { get; set; }
        public DbSet<Location>? Locations { get; set; }
        public DbSet<Vehicle>? Vehicles { get; set; }
        public DbSet<City>? Cities { get; set; }

        public DbSet<PasswordResetCode>? PasswordResetCodes { get; set; }
        public DbSet<StripeCustomer>? StripeCustomers { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            // Configure InvitedFriendInfo as part of InviteFriend entity
            modelBuilder.Entity<InviteFriend>().OwnsOne(i => i.InvitedFriend); // This tells EF Core that InvitedFriendInfo is part of InviteFriend and shouldn't be treated as a separate entity
            modelBuilder.Entity<User>().OwnsOne(u => u.NotifKey); // NotifKeys is owned by User and will not have its own table
            modelBuilder.Entity<CancelTrip>().OwnsOne(u => u.CancelReason); // NotifKeys is owned by User and will not have its own table
            modelBuilder
                .Entity<RefreshToken>()
                .HasOne(rt => rt.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(rt => rt.UserId);
            // Automatically apply all IEntityTypeConfiguration implementations in the assembly
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
        }
    }
}
