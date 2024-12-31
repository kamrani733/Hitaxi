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

            return await _context.UserPromos
                .FirstOrDefaultAsync(up => up.PromoId == promoId);
        }

        public async Task<IEnumerable<Promo>> GetAllByUserIdAsync(string userId)
        {
            if (_context.UserPromos == null)
              throw new InvalidOperationException("Promos set cannot be null.");

            return await _context.UserPromos
                .Where(up => up.UserId == userId)
                .Select(up => up.Promo)
                .ToListAsync();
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

        public async Task DeleteAsync(string promoId)
        {
            var promo = await GetByIdAsync(promoId);
            if (promo != null)
            {
                if (_context.Promos == null)
                  throw new InvalidOperationException("Promos set cannot be null.");

                _context.Promos.Remove(promo);
                await _context.SaveChangesAsync();
            }
        }

        Task<List<UserPromo>> IPromoRepository.GetAllByUserIdAsync(string userId)
        {
            throw new NotImplementedException();
        }

    }
}
