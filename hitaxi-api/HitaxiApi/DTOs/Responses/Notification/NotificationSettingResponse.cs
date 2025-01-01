using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class NotificationSettingResponse
    {
        public string Id { get; set; } = string.Empty;

        public bool IsGeneralNotificationOn { get; set; } = true;
        public bool IsSpecialOffersOn { get; set; } = true;
        public bool IsPromosAndDiscountsOn { get; set; } = true;
        public bool IsPaymentOn { get; set; } = true;
        public bool IsCashbackOn { get; set; } = true;
        public bool IsAppUpdateOn { get; set; } = true;
        public bool IsNewServiceAvailableOn { get; set; } = true;
        public bool IsNewTipsAvailableOn { get; set; } = true;

        public required string UserId { get; set; }

        public static NotificationSettingResponse MapToDto(NotificationSetting notificationSetting)
        {
            return new NotificationSettingResponse
            {
                Id = notificationSetting.Id,
                IsGeneralNotificationOn = notificationSetting.IsGeneralNotificationOn,
                IsSpecialOffersOn = notificationSetting.IsSpecialOffersOn,
                IsPromosAndDiscountsOn = notificationSetting.IsPromosAndDiscountsOn,
                IsPaymentOn = notificationSetting.IsPaymentOn,
                IsAppUpdateOn = notificationSetting.IsAppUpdateOn,
                IsCashbackOn = notificationSetting.IsCashbackOn,
                IsNewServiceAvailableOn = notificationSetting.IsNewServiceAvailableOn,
                UserId = notificationSetting.UserId,
                IsNewTipsAvailableOn = notificationSetting.IsNewTipsAvailableOn
            };
        }
    }
}
