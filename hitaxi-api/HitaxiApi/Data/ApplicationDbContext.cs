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
        public DbSet<CustomerServiceConversation>? CustomerServiceConversations { get; set; } // Add this line
        public DbSet<PrivacyPolicy>? PrivacyPolicies { get; set; } // Add this line

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder
                .Entity<CustomerServiceConversation>()
                .HasOne(c => c.Customer) // Relationship between CustomerServiceConversation and User (Customer)
                .WithMany(u => u.CustomerServiceConversations) // One User can have many conversations
                .HasForeignKey(c => c.UserId) // Foreign key property in CustomerServiceConversation
                .OnDelete(DeleteBehavior.Restrict); // Optional: Define delete behavior

            modelBuilder
                .Entity<CustomerServiceConversation>()
                .HasOne(c => c.CustomerServiceOperator) // Relationship between CustomerServiceConversation and User (CustomerServiceOperator)
                .WithMany() // Assuming CustomerServiceOperator has no navigation property for conversations
                .HasForeignKey(c => c.CustomerServiceOperatorId) // Foreign key property in CustomerServiceConversation
                .OnDelete(DeleteBehavior.Restrict); // Optional: Define delete behavior
        }
    }
}
