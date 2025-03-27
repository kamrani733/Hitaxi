using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class VehicleResponse
    {
        public string Id { get; set; } = string.Empty;
        public string PlateNum { get; set; } = string.Empty;
        public VehicleType VehicleType { get; set; } = VehicleType.Other;
        public int NumTrip { get; set; } = 0;
        public VehicleStatus Status { get; set; } = VehicleStatus.Active;
        public string? VehicleImgUrl { get; set; }
        public string DriverId { get; set; } = string.Empty;
        public ConfirmedStatus ConfirmedStatus { get; set; } = ConfirmedStatus.Pending;
        public string Model { get; set; } = string.Empty;

        public static VehicleResponse MapToDto(Vehicle vehicle)
        {
            if (vehicle == null)
            {
                throw new ArgumentNullException(nameof(vehicle), "Vehicle cannot be null");
            }

            return new VehicleResponse
            {
                Id = vehicle.Id,
                NumTrip = vehicle.NumTrip,
                VehicleImgUrl = vehicle.VehicleImgUrl,
                Status = vehicle.Status,
                VehicleType = vehicle.VehicleType,
                DriverId = vehicle.DriverId,
                Model = vehicle.Model ?? "",
                PlateNum = vehicle.PlateNum,
                ConfirmedStatus = vehicle.ConfirmedStatus,
            };
        }
    }
}