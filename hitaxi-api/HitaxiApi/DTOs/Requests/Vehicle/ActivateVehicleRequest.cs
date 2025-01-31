using System.ComponentModel.DataAnnotations;
using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Auth
{
    public class ActivateVehicleRequest
    {
        public required string VehicleId { get; set; }
        public required string DriverId { get; set; }
    }
}
