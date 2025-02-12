using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity;

namespace HitaxiApi.Data
{
    public class SeedData
    {
        public static async Task Initialize(
            IServiceProvider serviceProvider,
            UserManager<User> userManager,
            string? defaultPassword
        )
        {
            /**
             * Seed Users
             */
            var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();

            string[] roleNames = { "Admin", "Driver", "User", "CustomerService" };
            IdentityResult roleResult;

            foreach (var roleName in roleNames)
            {
                var roleExist = await roleManager.RoleExistsAsync(roleName);
                if (!roleExist)
                {
                    // Create the roles and seed them to the database
                    roleResult = await roleManager.CreateAsync(new IdentityRole(roleName));
                }
            }

            // Add default admin
            User? user = await userManager.FindByEmailAsync("admin@hitaxi.com");
            if (user == null)
            {
                user = new User()
                {
                    UserName = "admin@hitaxi.com",
                    Email = "admin@hitaxi.com",
                    FirstName = "Admin",
                };

                var result = await userManager.CreateAsync(user, defaultPassword ?? "Password@123");

                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(user, "Admin");
                }
            }
        }
    }
}
