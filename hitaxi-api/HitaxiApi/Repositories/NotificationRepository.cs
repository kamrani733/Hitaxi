using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

public class NotificationRepository : INotificationRepository
{
    private readonly ApplicationDbContext _context;

    public NotificationRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }

    // Create notification
    public async Task<Notification?> GetNotificationByIdAsync(string id)
    {
        if (_context.Notifications == null)
            throw new InvalidOperationException("Notifications is not initialized.");

        return await _context.Notifications.FindAsync(id);
    }

    public async Task<List<Notification>?> GetNotificationsByUserIdAsync(string userId)
    {
        if (_context.Notifications == null)
            throw new InvalidOperationException("Notifications is not initialized.");

        return await _context
            .Notifications.Where(notification => notification.UserId == userId)
            .ToListAsync();
    }

    // Create notification
    public async Task<Notification> CreateNotificationAsync(
        string userId,
        CreateNotificationRequest request
    )
    {
        var notification = new Notification
        {
            UserId = userId,
            Title = request.Title,
            Message = request.Message,
            Type = request.Type, // Uses default if not provided
            Status = request.Status, // Uses default if not provided
            Priority = request.Priority, // Uses default if not provided
            SentAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
        };
        if (_context.Notifications == null)
            throw new InvalidOperationException("Notifications is not initialized.");

        _context.Notifications.Add(notification);
        await _context.SaveChangesAsync();
        return notification;
    }

    // Update notification
    public async Task<Notification?> UpdateNotificationAsync(
        string notificationId,
        EditNotificationRequest request
    )
    {
        if (_context.Notifications == null)
            throw new InvalidOperationException("Notifications is not initialized.");

        var existingNotification = await _context.Notifications.FindAsync(notificationId);
        if (existingNotification == null)
            return null;

        // Update fields only if provided
        if (!string.IsNullOrEmpty(request.Title))
            existingNotification.Title = request.Title;

        if (!string.IsNullOrEmpty(request.Message))
            existingNotification.Message = request.Message;

        existingNotification.Status = request.Status;
        existingNotification.Priority = request.Priority;
        existingNotification.UpdatedAt = DateTime.UtcNow;
        existingNotification.ExpiryTime = request.ExpiryTime;

        _context.Notifications.Update(existingNotification);
        await _context.SaveChangesAsync();
        return existingNotification;
    }

    public async Task<bool> DeleteNotificationAsync(string notifId)
    {
        if (_context.Notifications == null)
            throw new InvalidOperationException("Notifications is not initialized.");

        var notification = await _context.Notifications.FindAsync(notifId);
        if (notification == null)
            return false;

        _context.Notifications.Remove(notification);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<NotificationSetting> CreateOrUpdateSettingsAsync(
        string userId,
        EditNotificationSettingRequest request
    )
    {
        if (_context.NotificationSettings == null)
            throw new InvalidOperationException("NotificationSettings is not initialized.");

        // Check if the user already has a NotificationSetting
        var existingSetting = await _context.NotificationSettings.FirstOrDefaultAsync(setting =>
            setting.UserId == userId
        );

        if (existingSetting != null)
        {
            existingSetting.IsGeneralNotificationOn = request.IsGeneralNotificationOn;
            existingSetting.IsSpecialOffersOn = request.IsSpecialOffersOn;
            existingSetting.IsPromosAndDiscountsOn = request.IsPromosAndDiscountsOn;
            existingSetting.IsPaymentOn = request.IsPaymentOn;
            existingSetting.IsCashbackOn = request.IsCashbackOn;
            existingSetting.IsAppUpdateOn = request.IsAppUpdateOn;
            existingSetting.IsNewServiceAvailableOn = request.IsNewServiceAvailableOn;
            existingSetting.IsNewTipsAvailableOn = request.IsNewTipsAvailableOn;
            existingSetting.UpdatedAt = DateTime.UtcNow;

            _context.NotificationSettings.Update(existingSetting);
            await _context.SaveChangesAsync();
            // If a setting exists, return it
            return existingSetting;
        }

        // If no setting exists, create one
        var newSetting = new NotificationSetting
        {
            UserId = userId,
            IsGeneralNotificationOn = true,
            IsSpecialOffersOn = true,
            IsPromosAndDiscountsOn = true,
            IsPaymentOn = true,
            IsCashbackOn = true,
            IsAppUpdateOn = true,
            IsNewServiceAvailableOn = true,
            IsNewTipsAvailableOn = true,
            UpdatedAt = DateTime.UtcNow,
        };

        // Add the new setting to the context and save changes
        _context.NotificationSettings.Add(newSetting);
        await _context.SaveChangesAsync();

        // Return the newly created setting
        return newSetting;
    }

    public async Task<NotificationSetting> GetNotificationSettingAsync(string userId)
    {
        if (_context.NotificationSettings == null)
            throw new InvalidOperationException("NotificationSettings is not initialized.");

        // Check if the user already has a NotificationSetting
        var existingSetting = await _context.NotificationSettings.FirstOrDefaultAsync(setting =>
            setting.UserId == userId
        );

        if (existingSetting == null)
        {
            // If no setting exists, create one
            var newSetting = new NotificationSetting
            {
                UserId = userId,
                IsGeneralNotificationOn = true,
                IsSpecialOffersOn = true,
                IsPromosAndDiscountsOn = true,
                IsPaymentOn = true,
                IsCashbackOn = true,
                IsAppUpdateOn = true,
                IsNewServiceAvailableOn = true,
                IsNewTipsAvailableOn = true,
                UpdatedAt = DateTime.UtcNow,
            };

            // Add the new setting to the context and save changes
            _context.NotificationSettings.Add(newSetting);
            await _context.SaveChangesAsync();
            return newSetting;
        }
        return existingSetting;
    }
}
