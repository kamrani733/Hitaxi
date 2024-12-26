using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class NotificationResponse
    {
        public string Id { get; set; } = string.Empty;

        public string Title { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public NotificationType Type { get; set; } = NotificationType.General;
        public NotificationStatus Status { get; set; } = NotificationStatus.Pending;
        public NotificationPriority Priority { get; set; } = NotificationPriority.Medium;
        public DateTime? ExpiryTime { get; set; }

        public string UserId { get; set; } = string.Empty;

        public static NotificationResponse MapToDto(Notification notification)
        {
            return new NotificationResponse
            {
                Id = notification.Id,
                Title = notification.Title,
                Message = notification.Message,
                ExpiryTime = notification.ExpiryTime,
                Priority = notification.Priority,
                Type = notification.Type,
                Status = notification.Status,
                UserId = notification.UserId,
            };
        }
    }
}
