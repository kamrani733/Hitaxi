namespace HitaxiApi.DTOs.Requests
{
    public class EditNotificationSettingRequest
    {
        public bool IsGeneralNotificationOn { get; set; } = false;
        public bool IsSpecialOffersOn { get; set; } = false;
        public bool IsPromosAndDiscountsOn { get; set; } = false;
        public bool IsPaymentOn { get; set; } = false;
        public bool IsCashbackOn { get; set; } = false;
        public bool IsAppUpdateOn { get; set; } = false;
        public bool IsNewServiceAvailableOn { get; set; } = false;
        public bool IsNewTipsAvailableOn { get; set; } = false;
    }
}
