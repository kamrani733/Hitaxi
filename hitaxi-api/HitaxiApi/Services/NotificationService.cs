using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Validators;

public class NotificationService : INotificationService
{
    private readonly INotificationRepository _notificationRepository;
    private readonly NotificationValidator _notificationValidator;

    public NotificationService(INotificationRepository notificationRepository, NotificationValidator notificationValidator)
    {
        _notificationRepository = notificationRepository;
        _notificationValidator = notificationValidator ?? throw new ArgumentNullException(nameof(notificationValidator));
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
        var validationResult = _notificationValidator.ValidateCreateNotificationRequest(request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid notification request: " + string.Join(", ", validationResult.Errors));
        }
        return await _notificationRepository.CreateNotificationAsync(userId, request);
    }

    public async Task<Notification?> UpdateNotificationAsync(
        string notificationId,
        EditNotificationRequest request
    )
    {
        
        var validationResult = _notificationValidator.ValidateEditNotificationRequest(request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid notification request: " + string.Join(", ", validationResult.Errors));
        }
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
