using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Data
{
    public class ApplicationDbContext : IdentityDbContext<User>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) 
            : base(options) { 

        }
        public DbSet<Address>? Addresses { get; set; }
        public DbSet<UserSavedAddress>? UserSavedAddresses { get; set; }

    }
}
