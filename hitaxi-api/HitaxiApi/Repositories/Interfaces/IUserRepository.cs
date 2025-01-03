using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface IUserRepository
{
    Task<User?> GetUserById(string userId);
    Task<DriverProfile?> GetDriverProfileByUserId(string userId);
    Task<bool> UpdateHeartbeat(User user);
    Task<DriverProfile?> CreateDriverProfile(DriverProfile profile);
    Task<DriverProfile?> GetDriverProfileById(string profileId);
    Task<DriverProfile?> UpdateAsync(CreateDirverProfileRequest request, string userId);
    Task MarkInactiveUsersAsync(TimeSpan inactivityThreshold);
}
