using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class StripeRepository : IStripeRepository
    {
        private readonly ApplicationDbContext _context;

        public StripeRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<StripeCustomer?> CreateStripeCustomer(StripeCustomer customerInfo)
        {
            var customer = new StripeCustomer
            {
                Name = customerInfo.Name,
                Email = customerInfo.Email,
                CustomerId = customerInfo.CustomerId,
            };
            if (_context.StripeCustomers == null)
            {
                return null;
            }
            await _context.StripeCustomers.AddAsync(customer);
            await _context.SaveChangesAsync();
            return customer;
        }

        public async Task<string?> GetCustomerIdByEmail(string email)
        {
            if (_context.StripeCustomers == null)
            {
                return null;
            }

            var customer = await _context.StripeCustomers.FirstOrDefaultAsync(c =>
                c.Email == email
            );

            return customer?.CustomerId;
        }
    }
}
