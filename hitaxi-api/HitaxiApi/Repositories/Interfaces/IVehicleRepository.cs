using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface IVehicleRepository
{
    Task<Vehicle?> ConfirmVehicle(string vehicleId);
    Task<Vehicle> CreateAsync(VehicleRequest request, string driverId);
    Task<Vehicle> UpdateAsync(Vehicle vehicle);
    Task<Vehicle?> GetByIdAsync(string vehicleId);
    Task<List<Vehicle>> GetUserVehicles(string userId);
}
