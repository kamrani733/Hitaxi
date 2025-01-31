using HitaxiApi.DTOs.Auth;
using HitaxiApi.Models;

public interface IVehicleService
{   
    Task<Vehicle?> ConfirmVehicle(string vehicleId);
    Task<Vehicle?> CreateVehicle(VehicleRequest request , string driverId);
    Task<Vehicle?> EditVehicle(VehicleRequest request, string vehicleId);
    Task<Vehicle?> GetVehicleById(string vehicleId);
    Task<List<Vehicle>> GetUserVehicles(string userId);

}
