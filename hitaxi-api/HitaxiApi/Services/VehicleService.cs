using HitaxiApi.DTOs.Auth;
using HitaxiApi.Models;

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

        public async Task<Vehicle?> ActivateVehicle(string vehicleId, string driverId)
        {
            return await _vehicleRepository.ActivateVehicle(vehicleId, driverId);
        }

        public async Task DeleteVehicleAsync(string vehicleId) =>
            await _vehicleRepository.DeleteVehicleAsync(vehicleId);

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
            existingVehicle.UpdatedAt = DateTime.UtcNow;
            if (request.Model != null)
                existingVehicle.Model = request.Model;

            if (request.Status != VehicleStatus.Active)
                existingVehicle.Status = request.Status;

            if (!string.IsNullOrEmpty(request.VehicleType.ToString()))
                existingVehicle.VehicleType = request.VehicleType;

            if (request.PlateNum != null)
                existingVehicle.PlateNum = request.PlateNum;

            existingVehicle.ConfirmedStatus = ConfirmedStatus.Pending;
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
