using System.Security.Claims;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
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
    public class UserController : ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly ILogger<UserController> _logger;
        private readonly IUserService _userService;

        public UserController(
            ILogger<UserController> logger,
            UserManager<User> userManager,
            IUserService userService
        )
        {
            _logger = logger;
            _userManager = userManager;
            _userService = userService;
        }

        // Endpoint to set up the user profile
        [HttpPut("setup-profile")]
        public async Task<IActionResult> UpdateUser([FromBody] UpdateUserRequest request)
        {
            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid request: {Request}", request);
                return BadRequest("Invalid request.");
            }

            var result = await _userService.UpdateUserProfile(request);
            if (!result.Succeeded)
            {
                _logger.LogError("User profile update failed. Errors: {Errors}", result.Errors);
                return BadRequest(new { Message = "Update failed.", Errors = result.Errors });
            }

            _logger.LogInformation("User profile updated successfully.");
            return Ok(
                new { Success = true, Message = "Your User Data has been Updated successfully." }
            );
        }

        // Endpoint to edit user profile
        [HttpPut("edit-profile")]
        public async Task<IActionResult> EditUser([FromBody] EditUserProfile request)
        {
            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid request: {Request}", request);
                return BadRequest("Invalid request.");
            }

            var result = await _userService.EditUserProfile(request);
            if (!result.Succeeded)
            {
                _logger.LogError("User profile edit failed. Errors: {Errors}", result.Errors);
                return BadRequest(new { Message = "Edit failed.", Errors = result.Errors });
            }

            _logger.LogInformation("User profile edited successfully.");
            return Ok(
                new { Success = true, Message = "Your User Data has been edited successfully." }
            );
        }

        // Endpoint to reset user password
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest("Invalid request.");

            var result = await _userService.ResetPassword(request, User);
            if (!result.Succeeded)
            {
                _logger.LogError("Password reset failed. Errors: {Errors}", result.Errors);
                return BadRequest(
                    new { Message = "Failed to reset password.", Errors = result.Errors }
                );
            }

            _logger.LogInformation("Password reset successfully.");
            return Ok(new { Message = "Your password has been reset successfully." });
        }

        [Authorize(Roles = "Driver")]
        [HttpPost("driver/profile")]
        public async Task<IActionResult> CreateDriverProfile([FromBody] CreateDirverProfileRequest request)
        {
            var userProfile = await _userService.CreateDriverProfile(request, User);
            if (userProfile == null)
                return NotFound("User not found.");
            var response = DriverProfileResponse.MapToDto(userProfile);   

            return Ok(response);
        }

        [Authorize(Roles = "Driver")]
        [HttpPut("driver/profile")]
        public async Task<IActionResult> EditDriverProfile([FromBody] CreateDirverProfileRequest request)
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (userId == null)
                return NotFound("User not found.");

            var updatedProf = await _userService.EditDriverProfile(request, userId);
             if (updatedProf == null)
                return NotFound("Could not update profile.");

            var response = DriverProfileResponse.MapToDto(updatedProf);   

            return Ok(response);
        }

        [HttpPost("heartbeat")]
        public async Task<IActionResult> UpdateDriverStatusAsync()
        {
            var result = await _userService.UpdateHeartbeat(User);
            if (!result)
                return NotFound("User did not found.");

            return Ok(new{ Message = "Driver status updated"});
        }
    
        [HttpGet("driver/{driverId}")]
        public async Task<IActionResult> GetDriverProfile(string driverId)
        {
            var result = await _userService.GetProfileByUserId(driverId);
            if (result == null)
            {
                return NotFound("Driver profile not found.");
            }
            // Check if the result isnull before proceeding with mapping to DTO
            var response = DriverProfileResponse.MapToDto(result);   
            return Ok(response);       
        }

        [HttpGet("status")]
        public async Task<IActionResult> GetUserStatus()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            var user =  await _userService.GetUserById(userId);
            if (user == null)
                return NotFound("User did not found.");

             var response = new UserStatusResponse
            {
                IsOnline = user.IsOnline,
                LastActiveAt = user.LastActiveAt
            };

            return Ok(response);
        }

    }
}
