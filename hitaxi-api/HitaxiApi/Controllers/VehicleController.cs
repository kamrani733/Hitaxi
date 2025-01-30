using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using HitaxiApi.DTOs.Auth;
namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]

    public class VehicleController : ControllerBase
    {
        private readonly IVehicleService _vehicleService;
        private readonly IUserService _userService;

        public VehicleController(IUserService userService,  IVehicleService vehicleService)
        {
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

        // Get all trips for a user
        [HttpGet]
        public async Task<IActionResult> GetUserVehicle()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });
            
            // Get all trip responses (including promos) for the user
            var vehicles = await _vehicleService.GetUserVehicles(userId);
            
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
                return BadRequest(new { Message = "Failed to Vehicle Trip." });

            var response = VehicleResponse.MapToDto(createdVehicle);  
            return CreatedAtAction(nameof(GetVehicleById), new { id = createdVehicle.Id }, response);
        }

        [HttpPost]
        public async Task<IActionResult> ConfirmVehicle(string vehicleId)
        {
            var updatedVehicle = await _vehicleService.ConfirmVehicle(vehicleId);
            if (updatedVehicle == null)
                return BadRequest(new { Message = "Failed to Update Trip." });

            var response = VehicleResponse.MapToDto(updatedVehicle);  
            return CreatedAtAction(nameof(GetVehicleById), new { id = updatedVehicle.Id }, response);
        }

        [HttpPut("{vehicleId}")]
        public async Task<IActionResult> UpdateVehicle(string vehicleId, [FromBody] VehicleRequest request)
        {

            var updatedVehicle = await _vehicleService.EditVehicle(request, vehicleId);
            if (updatedVehicle == null)
                return BadRequest(new { Message = "Failed to Update Vehicle." });

            var response = VehicleResponse.MapToDto(updatedVehicle);  
            return Ok(response);
        }

    }
}
