using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public enum VehicleType
    {
        Sedan,
        SUV,
        Truck,
        Van,
        Other,
    }

    public enum ConfirmedStatus
    {
        Pending,
        Confirmed,
        Rejected,
    }

    public enum ConfirmedStatus
    {
        Pending,
        Confirmed,
        Rejected
    }
    
    public enum VehicleStatus
    {
        Active,
        InRepair,
        Inactive,
    }

    public class Vehicle
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string PlateNum { get; set; } = string.Empty;

        [Required]
        public string Model { get; set; } = string.Empty;

        public ConfirmedStatus ConfirmedStatus { get; set; } = ConfirmedStatus.Pending;

        public VehicleType VehicleType { get; set; } = VehicleType.Other;

        public int NumTrip { get; set; } = 0;

        public VehicleStatus Status { get; set; } = VehicleStatus.Active;

        public DateTime RegisteredAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? DeletedAt { get; set; }

        [Required]
        public string DriverId { get; set; } = string.Empty;

        // Navigation Properties
        [ForeignKey("DriverId")]
        public virtual DriverProfile Driver { get; set; } = null!;
    }
}
