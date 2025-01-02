using HitaxiApi.Data;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
  public class UserRepository : IUserRepository
  {
    private readonly ApplicationDbContext _context;

    public UserRepository(ApplicationDbContext context)
    {
      _context = context ?? throw new ArgumentNullException(nameof(context));
    }
    public async Task<bool> UpdateHeartbeat(
      User user
    )
    {
        if (_context.Users == null)
          throw new InvalidOperationException("Users is not initialized.");
        // Save the changes to the Address
        _context.Update(user);
        await _context.SaveChangesAsync();
        // Commit the transaction
        return true;      
    }
  }
}
