using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class EditNotificationRequest
    {
        public required string Title { get; set; } = string.Empty;
        public required string Message { get; set; } = string.Empty;
        public NotificationType Type { get; set; } = NotificationType.General;
        public NotificationStatus Status { get; set; } = NotificationStatus.Pending;
        public DateTime? ExpiryTime { get; set; }
        public NotificationPriority Priority { get; set; } = NotificationPriority.Medium;
    }
}
