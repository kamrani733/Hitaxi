using System.ComponentModel.DataAnnotations;
using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Auth
{
    public class VehicleRequest
    {
        public VehicleType VehicleType = VehicleType.Sedan;
        public required string PlateNum { get; set; }
        public string Model { get; set; } = string.Empty;
        public VehicleStatus Status { get; set; } = VehicleStatus.Active;
    }
}        
