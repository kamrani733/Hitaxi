using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Helper;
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

        public async Task<List<User>> GetUsersByBirthday(int month, int day)
        {
            return await _context
                .Users.Where(u =>
                    u.DateOfBirth != null
                    && u.DateOfBirth.Value.Month == month
                    && u.DateOfBirth.Value.Day == day
                )
                .ToListAsync();
        }

        public async Task<bool> UpdateHeartbeat(User user)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users is not initialized.");
            // Save the changes to the Address
            _context.Update(user);

            await _context.SaveChangesAsync();
            // Commit the transaction
            return true;
        }

        public async Task SavePasswordResetCode(PasswordResetCode resetCode)
        {
            if (_context.PasswordResetCodes == null)
                throw new InvalidOperationException("PasswordResetCodes set cannot be null.");
            _context.PasswordResetCodes.Add(resetCode);
            await _context.SaveChangesAsync();
        }

        public async Task DeletePreviousResetCodes(string userId)
        {
            if (_context.PasswordResetCodes == null)
                throw new InvalidOperationException("PasswordResetCodes set cannot be null.");

            var existingCodes = _context.PasswordResetCodes.Where(c => c.UserId == userId);
            _context.PasswordResetCodes.RemoveRange(existingCodes);
            await _context.SaveChangesAsync();
        }

        public async Task<PasswordResetCode?> GetPasswordResetCode(string userId)
        {
            if (_context.PasswordResetCodes == null)
                throw new InvalidOperationException("PasswordResetCodes set cannot be null.");

            return await _context.PasswordResetCodes.FirstOrDefaultAsync(x =>
                x.UserId == userId && x.ExpirationTime > DateTime.UtcNow
            );
        }

        public async Task<User?> EditUserProfile(User userProfile)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("DriverProfiles set cannot be null.");

            _context.Users.Update(userProfile);
            await _context.SaveChangesAsync();
            return userProfile;
        }

        public async Task<DriverProfile?> CreateDriverProfile(DriverProfile profile)
        {
            if (_context.DriverProfiles == null)
                throw new InvalidOperationException("DriverProfiles set cannot be null.");

            _context.DriverProfiles.Add(profile);
            await _context.SaveChangesAsync();
            return profile;
        }

        public async Task RemovePasswordResetCode(PasswordResetCode resetCode)
        {
            if (_context.PasswordResetCodes == null)
                throw new InvalidOperationException("PasswordResetCodes set cannot be null.");
            _context.PasswordResetCodes.Remove(resetCode);
            await _context.SaveChangesAsync();
        }

        public async Task<DriverProfile?> GetDriverProfileById(string profileId)
        {
            if (_context.DriverProfiles == null)
                throw new InvalidOperationException("DriverProfiles set cannot be null.");

            return await _context
                .DriverProfiles.Include(dp => dp.Vehicles) // Include the related vehicles
                .FirstOrDefaultAsync(t => t.Id == profileId);
        }

        public async Task<User?> GetUserById(string userId)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users set cannot be null.");

            return await _context.Users.FirstOrDefaultAsync(t => t.Id == userId);
        }

        public async Task<User?> GetUserByEmail(string email)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users set cannot be null.");

            return await _context.Users.FirstOrDefaultAsync(t => t.Email == email);
        }

        public async Task RemoveRefreshToken(string token)
        {
            var oldRefreshToken = _context.RefreshTokens?.FirstOrDefault(rt => rt.Token == token);
            if (oldRefreshToken != null)
            {
                if (_context.RefreshTokens != null)
                {
                    _context.RefreshTokens.Remove(oldRefreshToken);
                }
                await _context.SaveChangesAsync();
            }
        }

        public async Task MarkInactiveUsersAsync(TimeSpan inactivityThreshold)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users set is not initialized.");

            var cutoffTime = DateTime.UtcNow - inactivityThreshold;

            var inactiveUsers = _context.Users.Where(user =>
                user.IsOnline && user.LastActiveAt < cutoffTime
            );

            foreach (var user in inactiveUsers)
            {
                user.IsOnline = false;
            }

            await _context.SaveChangesAsync();
        }

        public async Task<DriverProfile?> GetDriverProfileByUserId(string userId)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users set cannot be null.");
            Console.WriteLine($"User ID ******8 {userId}");
            var user = await _context
                .Users.Where(u => u.Id == userId)
                .Include(u => u.DriverProfile) // Include only DriverProfile
                .ThenInclude(dp => dp!.Vehicles) // Include Vehicles within DriverProfile
                .FirstOrDefaultAsync();

            if (user == null)
            {
                throw new InvalidOperationException("User not found.");
            }

            if (user.DriverProfile == null)
                return null;

            user.DriverProfile.Id = userId;
            return user.DriverProfile;
        }

        public async Task<DriverProfile?> UpdateDriverProfileById(DriverProfile driverProfile)
        {
            if (_context.DriverProfiles == null)
                throw new InvalidOperationException("Users set cannot be null.");

            var existingProfile = await _context.DriverProfiles.FirstOrDefaultAsync(u =>
                u.Id == driverProfile.Id
            );
            if (existingProfile == null)
                return null;
            if (driverProfile.DriveInfoDocUrl != null)
                existingProfile.DriveInfoDocUrl = driverProfile.DriveInfoDocUrl;
            if (driverProfile.LicenseImgUrl != null)
                existingProfile.LicenseImgUrl = driverProfile.LicenseImgUrl;
            if (
                driverProfile.Status != DriverStatus.Active
                && driverProfile.Status != DriverStatus.Inactive
                && driverProfile.Status != DriverStatus.OffDuty
            )
                existingProfile.Status = driverProfile.Status;
            if (driverProfile.LicenseNumber != null)
                existingProfile.LicenseNumber = driverProfile.LicenseNumber;
            _context.DriverProfiles.Update(existingProfile);
            await _context.SaveChangesAsync();

            return existingProfile;
        }

        public async Task<User?> GetUserByUsernameAsync(string userId)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users set cannot be null.");

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null)
                return null;

            return user;
        }

        public async Task<DriverProfile?> UpdateAsync(
            CreateDirverProfileRequest request,
            string userId
        )
        {
            if (_context.DriverProfiles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");
            var existingProfile = await _context
                .Users.Where(u => u.Id == userId)
                .Include(u => u.DriverProfile) // Ensure the DriverProfile is included
                .ThenInclude(dp => dp!.Vehicles) // Ensure Vehicles related to DriverProfile are included
                .Select(u => u.DriverProfile) // Select the DriverProfile from the user
                .FirstOrDefaultAsync();
            if (existingProfile == null)
                return null;

            // Update the Promo properties
            existingProfile.UpdatedAt = DateTime.UtcNow;
            existingProfile.DriverSubscription = request.Subscription;
            existingProfile.LicenseNumber = request.LicenseNumber;
            existingProfile.UpdatedAt = DateTime.UtcNow;
            _context.DriverProfiles.Update(existingProfile);
            await _context.SaveChangesAsync();
            return existingProfile;
        }

        public async Task<DriverProfile?> UpdateSubscriptionAsync(DriverProfile existingProfile)
        {
            if (_context.DriverProfiles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            _context.DriverProfiles.Update(existingProfile);
            await _context.SaveChangesAsync();
            return existingProfile;
        }

        public async Task<string> GenerateRefreshToken(RefreshToken refreshToken)
        {
            // Save to the database
            if (_context.RefreshTokens != null)
            {
                await _context.RefreshTokens.AddAsync(refreshToken);
            }
            else
            {
                throw new InvalidOperationException("RefreshTokens DbSet is null.");
            }
            await _context.SaveChangesAsync();

            return refreshToken.Token;
        }

        public async Task<RefreshToken?> GetRefreshToken(string refreshToken)
        {
            // Save to the database
            if (_context.RefreshTokens == null)
                throw new InvalidOperationException("RefreshTokens DbSet is null.");
            var refreshTokenEntity = await _context.RefreshTokens.FirstOrDefaultAsync(rt =>
                rt.Token == refreshToken
            );
            if (refreshTokenEntity == null || refreshTokenEntity.Expires < DateTime.UtcNow)
            {
                return null; // Token is invalid or expired
            }
            return refreshTokenEntity;
        }

        public async Task DeleteUserAsync(string email)
        {
            if (
                _context.Users == null
                || _context.Trips == null
                || _context.Addresses == null
                || _context.Conversations == null
            )
                throw new InvalidOperationException("Users DbSet is not initialized.");

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
            if (user == null)
                throw new KeyNotFoundException("User not found.");
            var trips = await _context.Trips.Where(t => t.UserId == user.Id).ToListAsync();
            var addresses = await _context.Addresses.Where(t => t.UserId == user.Id).ToListAsync();
            var conversations = await _context
                .Conversations.Where(c =>
                    c.Participant1Id == user.Id || c.Participant2Id == user.Id
                )
                .ToListAsync();

            _context.Trips.RemoveRange(trips); // or update UserId to null if FK allows it
            _context.Addresses.RemoveRange(addresses); // or update UserId to null if FK allows it
            _context.Conversations.RemoveRange(conversations); // or update UserId to null if FK allows it

            // Remove the user
            _context.Users.Remove(user);
            await _context.SaveChangesAsync();
        }

        public async Task<(
            List<User> Users,
            int TotalCount,
            Dictionary<string, List<string>> UserRoles
        )> GetAllUsersWithRoles(
            int pageNumber,
            int pageSize,
            string? roleFilter = null,
            string? searchTerm = null
        )
        {
            var query = _context.Users.AsQueryable();

            // Pre-join UserRoles and Roles for filtering
            if (!string.IsNullOrWhiteSpace(roleFilter))
            {
                var roleFilterLower = roleFilter.ToLower();
                query = query.Where(u =>
                    _context
                        .UserRoles.Where(ur => ur.UserId == u.Id)
                        .Join(
                            _context.Roles,
                            ur => ur.RoleId,
                            r => r.Id,
                            (ur, r) => r.Name.ToLower()
                        )
                        .Any(roleName => roleName == roleFilterLower)
                );
            }

            // Apply search filter
            if (!string.IsNullOrWhiteSpace(searchTerm))
            {
                var term = searchTerm.ToLower().Trim();
                query = query.Where(u =>
                    EF.Functions.Like((u.Email ?? "").ToLower(), $"%{term}%")
                    || EF.Functions.Like((u.UserName ?? "").ToLower(), $"%{term}%")
                    || EF.Functions.Like(
                        ((u.FirstName ?? "") + " " + (u.LastName ?? "")).ToLower(),
                        $"%{term}%"
                    )
                );
            }

            var totalCount = await query.CountAsync();

            // Materialize paged user list
            var users = await query
                .OrderBy(u => u.JoinedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .AsNoTracking()
                .ToListAsync();

            if (!users.Any())
                return (users, totalCount, new());

            var userIds = users.Select(u => u.Id).ToList();

            // Efficiently join roles in a single query
            var userIdToRoles = await _context
                .UserRoles.Where(ur => userIds.Contains(ur.UserId))
                .Join(
                    _context.Roles,
                    ur => ur.RoleId,
                    r => r.Id,
                    (ur, r) => new { ur.UserId, r.Name }
                )
                .GroupBy(x => x.UserId)
                .ToDictionaryAsync(g => g.Key, g => g.Select(x => x.Name ?? string.Empty).ToList());

            return (users, totalCount, userIdToRoles);
        }
    }
}
