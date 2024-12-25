using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Data
{
    public class ApplicationDbContext : IdentityDbContext<User>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options) { }

        public DbSet<Address>? Addresses { get; set; }
        public DbSet<UserSavedAddress>? UserSavedAddresses { get; set; }
        public DbSet<PaymentMethod>? PaymentMethods { get; set; } // Added
        public DbSet<Card>? Cards { get; set; } // Added
        public DbSet<FAQ>? FAQs { get; set; }
        public DbSet<Message>? Messages { get; set; }
        public DbSet<Conversation>? Conversations { get; set; } // Add this line
        public DbSet<PrivacyPolicy>? PrivacyPolicies { get; set; } // Add this line

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Automatically apply all IEntityTypeConfiguration implementations in the assembly
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
        }
    }
}
