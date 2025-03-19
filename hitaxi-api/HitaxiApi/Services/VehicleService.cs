using Hangfire;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.Models;

namespace HitaxiApi.Services
{
    public class VehicleService : IVehicleService
    {
        private readonly IVehicleRepository _vehicleRepository;
        private readonly IAzureStorageService _azureStorageService;

        public VehicleService(
            IVehicleRepository vehicleRepository,
            IAzureStorageService azureStorageService
        )
        {
            _azureStorageService = azureStorageService;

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

        public async Task<string> UploadVehicleImageAsync(IFormFile file, string vehicleId)
        {
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (string.IsNullOrEmpty(extension) || !allowedExtensions.Contains(extension))
                throw new ArgumentException(
                    "Invalid file type. Allowed types: JPG, JPEG, PNG, GIF."
                );

            if (file.Length > 1 * 1024 * 1024) // 5MB limit
                throw new ArgumentException("File size exceeds 1MB limit.");

            // Get user ID from token/claims
            var existingVehicle = await _vehicleRepository.GetByIdAsync(vehicleId);
            if (existingVehicle == null)
                throw new Exception("Vehicle not found.");

            // If there is already a profile image, schedule its deletion.
            if (
                !string.IsNullOrEmpty(existingVehicle.VehicleImgUrl)
                && existingVehicle.VehicleImgUrl.Contains("vehicle")
            )
            {
                var oldFileName = Path.GetFileName(
                    new Uri(existingVehicle.VehicleImgUrl).LocalPath
                );
                BackgroundJob.Enqueue(() => DeleteOldImageAsync(oldFileName));
            }

            // Generate a new unique filename.
            var newFileName = $"{vehicleId}-vehicle-{Guid.NewGuid()}{extension}";

            // Read file into memory before passing it to Hangfire
            using var memoryStream = new MemoryStream();
            await file.CopyToAsync(memoryStream);
            var fileBytes = memoryStream.ToArray(); // Convert to byte array (Hangfire-friendly)

            Console.WriteLine("Started uploading.");

            // Enqueue the upload job in Hangfire
            BackgroundJob.Enqueue(() => UploadFileToAzure(fileBytes, newFileName, vehicleId));

            Console.WriteLine("Scheduled upload in Hangfire.");

            // Temporarily set the new file name (without the URL yet)
            existingVehicle.VehicleImgUrl = $"Uploading: {newFileName}";

            // Update user profile with "uploading" status
            await _vehicleRepository.UpdateAsync(existingVehicle);

            return newFileName;
        }

        // Background job method
        public void UploadFileToAzure(byte[] fileBytes, string fileName, string userId)
        {
            using var stream = new MemoryStream(fileBytes);
            var newImageUrl = _azureStorageService
                .UploadFileAsync(stream, fileName)
                .GetAwaiter()
                .GetResult();

            Console.WriteLine($"Upload completed for {fileName}. Updating user profile...");

            // Update user profile image URL in the database
            UpdateUserProfileImage(newImageUrl, userId);
        }

        public void UpdateUserProfileImage(string newImageUrl, string vehicleId)
        {
            var vehicle = _vehicleRepository.GetByIdAsync(vehicleId).GetAwaiter().GetResult();

            if (vehicle != null)
            {
                vehicle.VehicleImgUrl = newImageUrl;
                _vehicleRepository.UpdateAsync(vehicle).GetAwaiter().GetResult();
            }
        }

        // This method will delete the old image as a background job
        public async Task DeleteOldImageAsync(string fileName)
        {
            await _azureStorageService.DeleteFileAsync(fileName);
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
