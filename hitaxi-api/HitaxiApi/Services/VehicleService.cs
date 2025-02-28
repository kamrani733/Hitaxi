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
            if (existingVehicle == null)
            {
                Console.WriteLine("Vehicle is null");
                return null;
            }

            // Update the UpdatedAt timestamp
            existingVehicle.UpdatedAt = DateTime.UtcNow;

            // Only update the Model if a non-empty value is provided.
            if (!string.IsNullOrWhiteSpace(request.Model))
            {
                existingVehicle.Model = request.Model;
            }

            // Always update the Status as this is explicitly being sent.
            existingVehicle.Status = request.Status;

            // Update VehicleType only if provided (assuming it's a string or can be checked similarly)
            if (!string.IsNullOrWhiteSpace(request.VehicleType.ToString()))
            {
                existingVehicle.VehicleType = request.VehicleType;
            }

            // Only update the PlateNum if a non-empty value is provided.
            if (!string.IsNullOrWhiteSpace(request.PlateNum))
            {
                existingVehicle.PlateNum = request.PlateNum;
            }

            // Mark the vehicle as pending confirmation
            existingVehicle.ConfirmedStatus = ConfirmedStatus.Pending;

            // Save the changes via your repository.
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
