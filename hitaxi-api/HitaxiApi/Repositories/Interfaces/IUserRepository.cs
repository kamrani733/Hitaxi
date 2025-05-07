using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Helper;
using HitaxiApi.Models;

public interface IUserRepository
{
    Task DeleteUserAsync(string email);

    Task<(
        List<User> Users,
        int TotalCount,
        Dictionary<string, List<string>> UserRoles
    )> GetAllUsersWithRoles(
        int pageNumber,
        int pageSize,
        string? roleFilter = null,
        string? searchTerm = null
    );
    Task<User?> EditUserProfile(User userProfile);
    Task<DriverProfile?> UpdateDriverProfileById(DriverProfile driverProfile);
    Task<List<User>> GetUsersByBirthday(int month, int day);
    Task<User?> GetUserByEmail(string email);
    Task<DriverProfile?> UpdateSubscriptionAsync(DriverProfile existingProfile);
    Task DeletePreviousResetCodes(string userId);
    Task<RefreshToken?> GetRefreshToken(string refreshToken);
    Task<User?> GetUserByUsernameAsync(string userId);
    Task<string> GenerateRefreshToken(RefreshToken refreshToken);
    Task RemoveRefreshToken(string token);
    Task<PasswordResetCode?> GetPasswordResetCode(string userId);
    Task RemovePasswordResetCode(PasswordResetCode resetCode); // Add this method
    Task SavePasswordResetCode(PasswordResetCode resetCode);
    Task<User?> GetUserById(string userId);
    Task<DriverProfile?> GetDriverProfileByUserId(string userId);
    Task<bool> UpdateHeartbeat(User user);
    Task<DriverProfile?> CreateDriverProfile(DriverProfile profile);
    Task<DriverProfile?> GetDriverProfileById(string profileId);
    Task<DriverProfile?> UpdateAsync(CreateDirverProfileRequest request, string userId);
    Task MarkInactiveUsersAsync(TimeSpan inactivityThreshold);
}
