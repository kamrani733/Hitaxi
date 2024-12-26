using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class NotificationService : INotificationService
{
    private readonly INotificationRepository _notificationRepository;

    public NotificationService(INotificationRepository notificationRepository)
    {
        _notificationRepository = notificationRepository;
    }

    public async Task<Notification?> GetNotificationByIdAsync(string id)
    {
        return await _notificationRepository.GetNotificationByIdAsync(id);
    }

    public async Task<List<Notification>?> GetNotificationsByUserIdAsync(string userId)
    {
        return await _notificationRepository.GetNotificationsByUserIdAsync(userId);
    }

    public async Task<Notification> CreateNotificationAsync(
        string userId,
        CreateNotificationRequest request
    )
    {
        return await _notificationRepository.CreateNotificationAsync(userId, request);
    }

    public async Task<Notification?> UpdateNotificationAsync(
        string notificationId,
        EditNotificationRequest request
    )
    {
        return await _notificationRepository.UpdateNotificationAsync(notificationId, request);
    }

    public async Task<bool> DeleteNotificationAsync(string id)
    {
        return await _notificationRepository.DeleteNotificationAsync(id);
    }

    public async Task<NotificationSetting> CreateOrUpdateSettingsAsync(
        string userId,
        EditNotificationSettingRequest request
    )
    {
        return await _notificationRepository.CreateOrUpdateSettingsAsync(userId, request);
    }

    public async Task<NotificationSetting> GetNotificationSettingAsync(string userId)
    {
        return await _notificationRepository.GetNotificationSettingAsync(userId);
    }
}
