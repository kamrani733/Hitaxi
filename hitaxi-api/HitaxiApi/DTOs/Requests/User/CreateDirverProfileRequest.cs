using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class CreateDirverProfileRequest
    {
        public DriverSubscription Subscription { get; set; } = DriverSubscription.NotSubscribed;
        public DriverStatus Status { get; set; } = DriverStatus.Active;
        public string LicenseNumber { get; set; } = string.Empty;
        public string LicenseImgUrl { get; set; } = string.Empty;
    }
}
