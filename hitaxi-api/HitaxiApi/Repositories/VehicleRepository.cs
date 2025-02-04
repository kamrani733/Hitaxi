using HitaxiApi.Data;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class VehicleRepository : IVehicleRepository
    {
        private readonly ApplicationDbContext _context;

        public VehicleRepository(ApplicationDbContext context)
        {
            _context = context ?? throw new ArgumentNullException(nameof(context));
        }

        public async Task<Vehicle?> ConfirmVehicle(string vehicleId)
        {
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            var vehicle = await _context.Vehicles.FirstOrDefaultAsync(v => v.Id == vehicleId);
            if (vehicle == null)
                throw new InvalidOperationException("Vehicle not found.");

            vehicle.ConfirmedStatus = ConfirmedStatus.Confirmed;
            _context.Vehicles.Update(vehicle);
            await _context.SaveChangesAsync();
            return vehicle;
        }

        public async Task<Vehicle?> ActivateVehicle(string vehicleId, string driverId)
        {
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            // Check if there's already a vehicle with Status == 0 for the driver
            var existingActiveVehicle = await _context
                .Vehicles.Where(v => v.DriverId == driverId && v.Status == VehicleStatus.Active)
                .FirstOrDefaultAsync();
            if (existingActiveVehicle != null)
                return null;
            var vehicle = await _context.Vehicles.FirstOrDefaultAsync(v =>
                v.Id == vehicleId && v.DriverId == driverId
            );
            if (vehicle == null)
                return null;

            vehicle.ConfirmedStatus = ConfirmedStatus.Confirmed;
            vehicle.Status = VehicleStatus.Active;
            _context.Vehicles.Update(vehicle);
            await _context.SaveChangesAsync();
            return vehicle;
        }

        public async Task DeleteVehicleAsync(string vehicleId)
        {
            // First, delete the related TripPromos for this trip.
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            // Now, delete the Trip itself.
            var vehicle = await _context.Vehicles.FindAsync(vehicleId);
            if (vehicle != null)
            {
                _context.Vehicles.Remove(vehicle);
                await _context.SaveChangesAsync(); // Save the changes to remove the trip
            }
        }

        public async Task<Vehicle> CreateAsync(VehicleRequest request, string driverId)
        {
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            // Retrieve the driver profile
            var driverProfile = await _context
                .Users.Where(u => u.Id == driverId)
                .Select(u => u.DriverProfile)
                .FirstOrDefaultAsync();

            if (driverProfile == null)
                throw new InvalidOperationException(
                    "DriverProfile not found for the provided DriverId."
                );
            // Create the new vehicle
            var vehicle = new Vehicle
            {
                Status = VehicleStatus.Inactive, // Set to Active by default
                DriverId = driverProfile.Id,
                RegisteredAt = DateTime.UtcNow,
                NumTrip = 0,
                Model = request.Model,
                PlateNum = request.PlateNum,
                VehicleType = request.VehicleType,
                ConfirmedStatus = ConfirmedStatus.Pending,
            };

            // Add and save the new vehicle
            _context.Vehicles.Add(vehicle);
            await _context.SaveChangesAsync();

            return vehicle;
        }

        public async Task<Vehicle?> GetByIdAsync(string vehicleId)
        {
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            return await _context.Vehicles.FirstOrDefaultAsync(v => v.Id == vehicleId);
        }

        public async Task<List<Vehicle>> GetUserVehicles(string userId)
        {
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");
            var driverProfile = await _context
                .Users // Assuming "Users" is your DbSet for drivers
                .Where(u => u.Id == userId)
                .Select(u => u.DriverProfile) // Select the related DriverProfileId
                .FirstOrDefaultAsync();

            if (driverProfile == null)
                throw new InvalidOperationException("DriverProfiles is not defined.");

            var vehicles = await _context
                .Vehicles.Where(v => v.DriverId == driverProfile.Id)
                .ToListAsync();

            if (vehicles == null || !vehicles.Any())
                return [];
            return vehicles;
        }

        public async Task<Vehicle> UpdateAsync(Vehicle vehicle)
        {
            if (_context.Vehicles == null)
                throw new InvalidOperationException("Vehicles set cannot be null.");

            var existingActiveVehicle = await _context
                .Vehicles.Where(v => v.Status == VehicleStatus.Active)
                .FirstOrDefaultAsync();

            if (existingActiveVehicle != null)
            {
                if (
                    vehicle.Status == VehicleStatus.Active
                    && Guid.TryParse(vehicle.Id.ToString(), out var vehicleGuid)
                    && Guid.TryParse(
                        existingActiveVehicle.Id.ToString(),
                        out var existingActiveVehicleGuid
                    )
                    && vehicleGuid != existingActiveVehicleGuid
                )
                {
                    throw new InvalidOperationException(
                        "A vehicle with status 'Active' already exists for this driver."
                    );
                }
            }
            _context.Vehicles.Update(vehicle);
            await _context.SaveChangesAsync();
            return vehicle;
        }
    }
}
