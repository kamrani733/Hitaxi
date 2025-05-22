using HitaxiApi.Data;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class PromoRepository : IPromoRepository
    {
        private readonly ApplicationDbContext _context;

        public PromoRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<bool> HasActiveBirthdayPromo(string userId, int year)
        {
            if (_context.UserPromos == null)
                throw new InvalidOperationException("Promos set cannot be null.");

            return await _context
                .UserPromos.Include(up => up.Promo)
                .AnyAsync(up =>
                    up.UserId == userId
                    && up.Promo.DiscountType == DiscountType.BirthDay
                    && up.Promo.CreatedAt.Year == year
                    && !up.IsUsed
                );
        }

        public async Task<Promo?> GetByIdAsync(string promoId)
        {
            if (_context.Promos == null)
                throw new InvalidOperationException("Promos set cannot be null.");

            return await _context.Promos.FindAsync(promoId);
        }

        public async Task<UserPromo?> GetUserPromoByPromoIdAsync(string promoId)
        {
            if (_context.UserPromos == null)
                throw new InvalidOperationException("UserPromos set cannot be null.");

            return await _context.UserPromos.FirstOrDefaultAsync(up => up.PromoId == promoId);
        }

        public async Task<List<UserPromo>?> GetAllByUserIdAsync(string userId)
        {
            if (_context.UserPromos == null || _context.TripPromos == null)
                throw new InvalidOperationException("UserPromos set cannot be null.");
            // First: Check if the user has used ANY promo today
            // var hasUsedPromoToday = await _context
            //     .TripPromos.Where(tp => tp.Trip.UserId == userId && tp.AppliedAt.HasValue)
            //     .AnyAsync(tp =>
            //         tp.AppliedAt.HasValue && tp.AppliedAt.Value.Date == DateTime.UtcNow.Date
            //     );

            // if (hasUsedPromoToday)
            // {
            //     // If used today, return an empty list
            //     return new List<UserPromo>();
            // }

            var promos = await _context
                .UserPromos.Include(up => up.Promo) // load related Promo
                .Where(t => t.UserId == userId && t.Promo.Status == PromoStatus.Active)
                .ToListAsync();

            if (promos == null || !promos.Any())
                return [];

            return promos;
        }

        public async Task<UserPromo> CreateUserPromoAsync(UserPromo userPromo)
        {
            if (_context.UserPromos == null)
                throw new InvalidOperationException("UserPromos set cannot be null.");

            _context.UserPromos.Add(userPromo);
            await _context.SaveChangesAsync();
            return userPromo;
        }

        public async Task<Promo> CreatePromoAsync(Promo Promo)
        {
            if (_context.Promos == null)
                throw new InvalidOperationException("Promos set cannot be null.");
            // 1. Find all expired but still active promos
            var expiredPromos = await _context
                .Promos.Where(p =>
                    p.Status == PromoStatus.Active && p.ExpireAt < DateTime.UtcNow.Date
                )
                .ToListAsync();

            // 2. Set status to Inactive
            foreach (var expiredPromo in expiredPromos)
            {
                expiredPromo.Status = PromoStatus.Inactive;
                expiredPromo.UpdatedAt = DateTime.UtcNow;
            }

            _context.Promos.Add(Promo);
            await _context.SaveChangesAsync();
            return Promo;
        }

        public async Task<Promo> UpdatePromoAsync(Promo promo)
        {
            if (_context.Promos == null)
                throw new InvalidOperationException("Promos set cannot be null.");

            _context.Promos.Update(promo);
            await _context.SaveChangesAsync();
            return promo;
        }

        public async Task<bool> DeleteAsync(string promoId)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                if (_context.Promos == null)
                    throw new InvalidOperationException("Promo is not initialized.");

                // Find the FAQ by ID
                var promo = await GetByIdAsync(promoId);
                if (promo == null)
                    return false; // FAQ not found

                // Remove the FAQ
                _context.Promos.Remove(promo);
                await _context.SaveChangesAsync();

                // Commit the transaction
                await transaction.CommitAsync();
                return true;
            }
            catch (Exception)
            {
                // Rollback transaction in case of error
                await transaction.RollbackAsync();
                throw; // Re-throw the exception
            }
        }
    }
}
