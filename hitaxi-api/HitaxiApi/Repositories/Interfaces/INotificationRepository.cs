// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface INotificationRepository
{
    Task<Notification> CreateNotificationAsync(string userId, CreateNotificationRequest request);
    Task<Notification?> UpdateNotificationAsync(
        string notificationId,
        EditNotificationRequest request
    );
    Task<bool> DeleteNotificationAsync(string id);
    Task<List<Notification>?> GetNotificationsByUserIdAsync(string userId);
    Task<Notification?> GetNotificationByIdAsync(string id);
    Task<NotificationSetting> CreateOrUpdateSettingsAsync(
        string userId,
        EditNotificationSettingRequest request
    );
    Task<NotificationSetting> GetNotificationSettingAsync(string userId);
}
