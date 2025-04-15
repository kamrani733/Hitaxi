using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class DriverProfileResponse
    {
        public string Id { get; set; } = string.Empty;
        public string? ProfileImageUrl { get; set; }
        public string? DriveInfoDocUrl { get; set; }
        public DriverSubscription Subscription { get; set; } = DriverSubscription.NotSubscribed;
        public DateTime MemberSince { get; set; }
        public double NumTrips { get; set; } = 0.0;
        public double Rating { get; set; } = 0.0;
        public string LicenseNumber { get; set; } = string.Empty;
        public string LicenseImgUrl { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public string? CarModel { get; set; }
        public string? PlateNum { get; set; }
        public int YearsOfMembership { get; set; }

        public static DriverProfileResponse MapToDto(DriverProfile driverProfile)
        {
            if (driverProfile == null)
            {
                throw new ArgumentNullException(
                    nameof(driverProfile),
                    "Driver profile cannot be null."
                );
            }

            // Ensure the User is not null
            var user =
                driverProfile.User
                ?? throw new ArgumentNullException(
                    nameof(driverProfile.User),
                    "User cannot be null."
                );

            // Ensure Vehicles is not null
            var activeVehicles =
                driverProfile.Vehicles?.Where(v => v.Status == VehicleStatus.Active)
                ?? Enumerable.Empty<Vehicle>();

            // Select the first active vehicle if available
            var primaryVehicle = activeVehicles.FirstOrDefault();

            return new DriverProfileResponse
            {
                Id = driverProfile.Id,
                LicenseImgUrl = driverProfile.LicenseImgUrl,
                LicenseNumber = driverProfile.LicenseNumber,
                UserName = $"{driverProfile.User.FirstName} {driverProfile.User.LastName}",
                Rating = driverProfile.Rating,
                PhoneNumber = driverProfile.User.PhoneNumber ?? "",
                MemberSince = driverProfile.User.JoinedAt,
                YearsOfMembership = DateTime.UtcNow.Year - driverProfile.User.JoinedAt.Year,
                PlateNum = primaryVehicle?.PlateNum,
                CarModel = primaryVehicle?.Model,
                Subscription = driverProfile.DriverSubscription,
                DriveInfoDocUrl = driverProfile.DriveInfoDocUrl,
                ProfileImageUrl = driverProfile.User.ProfileImageUrl,
            };
        }
    }
}
