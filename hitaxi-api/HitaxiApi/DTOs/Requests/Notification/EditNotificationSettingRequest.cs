namespace HitaxiApi.DTOs.Requests
{
    public class EditNotificationSettingRequest
    {
        public bool IsGeneralNotificationOn { get; set; } = true;
        public bool IsSpecialOffersOn { get; set; } = true;
        public bool IsPromosAndDiscountsOn { get; set; } = true;
        public bool IsPaymentOn { get; set; } = true;
        public bool IsCashbackOn { get; set; } = true;
        public bool IsAppUpdateOn { get; set; } = true;
        public bool IsNewServiceAvailableOn { get; set; } = true;
        public bool IsNewTipsAvailableOn { get; set; } = true;
    }
}
