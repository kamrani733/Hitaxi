using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class CreateDirverProfileRequest
    {
        public DriverStatus Status { get; set; } = DriverStatus.Active;
        public string LicenseNo { get; set; } = string.Empty;
      }
}
