using System.Security.Claims;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class VehicleController : ControllerBase
    {
        private readonly UserManager<User> _userManager;

        private readonly IVehicleService _vehicleService;
        private readonly IUserService _userService;

        public VehicleController(
            IUserService userService,
            IVehicleService vehicleService,
            UserManager<User> userManager
        )
        {
            _userManager = userManager;

            _userService = userService;
            _vehicleService = vehicleService;
        }

        // Get a trip by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetVehicleById(string id)
        {
            var vehicle = await _vehicleService.GetVehicleById(id);
            return Ok(vehicle);
        }

        [HttpPost("upload-vehicle-image/{vehicleId}")]
        public async Task<IActionResult> UploadVehicleImageAsync(IFormFile file, string vehicleId)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            try
            {
                var imageUrl = await _vehicleService.UploadVehicleImageAsync(file, vehicleId);
                return Ok(new { ImageUrl = imageUrl });
            }
            catch (ArgumentException argEx)
            {
                return BadRequest(argEx.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex);
            }
        }

        // Get all trips for a user
        [HttpGet]
        public async Task<IActionResult> GetUserVehicle([FromQuery] string? userId = null)
        {
            string? actualUserId = userId;
            if (string.IsNullOrEmpty(actualUserId))
            {
                // If no userId is provided, get it from the token
                actualUserId = await _userService.GetUserIdFromTokenAsync(User);
            }

            if (string.IsNullOrEmpty(actualUserId))
                return Unauthorized(new { Message = "User not authenticated." });

            // Get all trip responses (including promos) for the user
            var vehicles = await _vehicleService.GetUserVehicles(actualUserId);

            // If no trips are found, return an empty list
            if (vehicles == null || !vehicles.Any())
                return Ok(new { Message = "User has not any vehicles." });
            var response = vehicles.Select(VehicleResponse.MapToDto).ToList();

            return Ok(response);
        }

        [HttpPost]
        public async Task<IActionResult> CreateVehicle([FromBody] VehicleRequest request)
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);

            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var createdVehicle = await _vehicleService.CreateVehicle(request, userId);
            if (createdVehicle == null)
                return BadRequest(new { Message = "Failed to Create Vehicle." });

            var response = VehicleResponse.MapToDto(createdVehicle);
            return CreatedAtAction(
                nameof(GetVehicleById),
                new { id = createdVehicle.Id },
                response
            );
        }

        [HttpPost("confirm")]
        public async Task<IActionResult> ConfirmVehicle(string vehicleId)
        {
            var updatedVehicle = await _vehicleService.ConfirmVehicle(vehicleId);
            if (updatedVehicle == null)
                return BadRequest(new { Message = "Failed to Update Vehicle." });

            var response = VehicleResponse.MapToDto(updatedVehicle);
            return CreatedAtAction(
                nameof(GetVehicleById),
                new { id = updatedVehicle.Id },
                response
            );
        }

        [HttpPost("activate")]
        public async Task<IActionResult> ActivateVehicle([FromBody] ActivateVehicleRequest request)
        {
            var updatedVehicle = await _vehicleService.ActivateVehicle(
                request.VehicleId,
                request.DriverId
            );
            if (updatedVehicle == null)
                return BadRequest(
                    new
                    {
                        Message = "Failed to Activate Vehicle. Driver has another Active Vehicle or Vehicle did not found.",
                    }
                );

            var response = VehicleResponse.MapToDto(updatedVehicle);
            return CreatedAtAction(
                nameof(GetVehicleById),
                new { id = updatedVehicle.Id },
                response
            );
        }

        // Delete a trip
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrip(string id)
        {
            var existingVehicle = await _vehicleService.GetVehicleById(id);
            if (existingVehicle == null)
                return NotFound(new { Message = "Vehicle not found" });

            await _vehicleService.DeleteVehicleAsync(id);
            return Ok(new { Message = "Vehicle deleted successfully." });
        }

        [HttpPut("{vehicleId}")]
        public async Task<IActionResult> UpdateVehicle(
            string vehicleId,
            [FromBody] VehicleRequest request
        )
        {
            var updatedVehicle = await _vehicleService.EditVehicle(request, vehicleId);
            if (updatedVehicle == null)
                return BadRequest(
                    new
                    {
                        Message = "Failed to Update Vehicle. Perhaps the Id is not correct or user has already an Active vehicle.",
                    }
                );

            var response = VehicleResponse.MapToDto(updatedVehicle);
            return Ok(response);
        }

        public async Task<bool> IsUserAdmin(ClaimsIdentity claimsIdentity)
        {
            // Admin passed userId explicitly

            var userIdClaim = claimsIdentity?.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userIdClaim == null)
            {
                return false;
            }
            var adminUser = await _userManager.FindByIdAsync(userIdClaim);
            if (adminUser == null)
            {
                return false;
            }

            var adminRole = await _userManager.GetRolesAsync(adminUser);
            if (adminRole.Contains("Admin") == false)
                return false;
            return true;
        }
    }
}
