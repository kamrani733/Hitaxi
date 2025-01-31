using HitaxiApi.Models;
using HitaxiApi.DTOs.Auth;

namespace HitaxiApi.Services
{
    public class VehicleService : IVehicleService
    {
        private readonly IVehicleRepository _vehicleRepository;

        public VehicleService(IVehicleRepository vehicleRepository)
        {
            _vehicleRepository = vehicleRepository;
        }

        public async Task<Vehicle?> ConfirmVehicle(string vehicleId)
        {
          return await _vehicleRepository.ConfirmVehicle(vehicleId);
        }

        public async Task<Vehicle?> CreateVehicle(VehicleRequest request, string driverId)
        {
          return await _vehicleRepository.CreateAsync(request, driverId);
        }
        public async Task<Vehicle?> EditVehicle(VehicleRequest request, string vehicleId)
        {
            var existingVehicle = await _vehicleRepository.GetByIdAsync(vehicleId);
            Console.WriteLine(vehicleId);

            if (existingVehicle == null)
            {
                Console.WriteLine("Vehicle is null");
                return null;
            }
            // Update the Promo properties
            existingVehicle.UpdatedAt =  DateTime.UtcNow;
            existingVehicle.Status = request.Status;
            existingVehicle.Model = request.Model;
            existingVehicle.VehicleType = request.VehicleType;
            existingVehicle.PlateNum = request.PlateNum;
            var updatedVehicle = await _vehicleRepository.UpdateAsync(existingVehicle);
            return updatedVehicle;
        }
        public async Task<List<Vehicle>> GetUserVehicles(string userId)
        {
          return await _vehicleRepository.GetUserVehicles(userId);
        }
        public async Task<Vehicle?> GetVehicleById(string vehicleId)
        {
            return await _vehicleRepository.GetByIdAsync(vehicleId);
        }
    }
}
