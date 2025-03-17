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
        private readonly IAzureStorageService _azureStorageService;

        public UserController(
            ILogger<UserController> logger,
            UserManager<User> userManager,
            IUserService userService,
            IAzureStorageService azureStorageService
        )
        {
            _logger = logger;
            _azureStorageService = azureStorageService;
            _userManager = userManager;
            _userService = userService;
        }

        [HttpPost("upload-profile-image")]
        public async Task<IActionResult> UploadProfileImage(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (string.IsNullOrEmpty(extension) || !allowedExtensions.Contains(extension))
                return BadRequest("Invalid file type. Allowed types: JPG, JPEG, PNG, GIF.");

            if (file.Length > 5 * 1024 * 1024) // 5MB
                return BadRequest("File size exceeds 5MB limit.");

            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                var user = await _userManager.FindByIdAsync(userId);
                if (user == null)
                    return NotFound("User not found.");

                // Generate unique filename
                var fileName = $"{userId}-{Guid.NewGuid()}{extension}";

                using var stream = file.OpenReadStream();
                var imageUrl = await _azureStorageService.UploadFileAsync(stream, fileName);

                // Update user's profile image URL
                var updateRequest = new UpdateUserRequest
                {
                    Email = user.Email,
                    ProfileImageUrl = imageUrl,
                };

                var result = await _userService.UpdateUserProfile(updateRequest);
                if (!result.Succeeded)
                    return BadRequest(
                        new { Message = "Failed to update profile image.", Errors = result.Errors }
                    );

                return Ok(new { ImageUrl = imageUrl });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error uploading profile image.");
                return StatusCode(500, "An error occurred while uploading the image.");
            }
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
        public async Task<IActionResult> CreateDriverProfile(
            [FromBody] CreateDirverProfileRequest request
        )
        {
            var userProfile = await _userService.CreateDriverProfile(request, User);
            if (userProfile == null)
                return NotFound("User not found.");
            var response = DriverProfileResponse.MapToDto(userProfile);

            return Ok(response);
        }

        [Authorize(Roles = "Driver")]
        [HttpPut("driver/profile")]
        public async Task<IActionResult> EditDriverProfile(
            [FromBody] CreateDirverProfileRequest request
        )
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

            return Ok(new { Message = "Driver status updated" });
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

        [HttpGet("user-profile/{userId}")]
        public async Task<IActionResult> GetUserProfile(string userId)
        {
            var result = await _userService.GetUserById(userId);
            if (result == null)
            {
                return NotFound("User profile not found.");
            }
            // Check if the result isnull before proceeding with mapping to DTO
            var response = UserProfileResponse.MapToDto(result);
            return Ok(response);
        }

        [HttpPost("request-password-reset")]
        public async Task<IActionResult> RequestPasswordReset()
        {
            // Get the authenticated user's email from the token
            var user = await _userManager.GetUserAsync(User);
            if (user == null)
            {
                _logger.LogWarning("User not found.");
                return NotFound("User not found.");
            }

            if (string.IsNullOrEmpty(user.Email))
            {
                _logger.LogWarning("User email is null or empty.");
                return BadRequest("User email is invalid.");
            }

            var result = await _userService.RequestPasswordReset(user.Email);
            if (!result.Succeeded)
            {
                _logger.LogError("Password reset request failed. Errors: {Errors}", result.Errors);
                return BadRequest(
                    new { Message = "Failed to request password reset.", result.Errors }
                );
            }

            _logger.LogInformation("Password reset code sent to {Email}.", user.Email);
            return Ok(new { Message = "Password reset code sent to your email." });
        }

        [HttpPost("driver/activate-driver/{userId}")]
        public async Task<IActionResult> ActiveDriver(string userId)
        {
            var result = await _userService.ActiveTheDriver(userId);
            if (result == null)
            {
                return BadRequest(new { Message = "Couldn't Active The Driver." });
            }

            return Ok(new { Message = "Driver Activated Successfully!" });
        }

        [HttpPost("verify-password-reset-code")]
        public async Task<IActionResult> VerifyPasswordResetCode(
            [FromBody] VerifyPasswordResetCodeRequest request
        )
        {
            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid request: {Request}", request);
                return BadRequest("Invalid request.");
            }

            // Get the authenticated user's ID from the token
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (userId == null)
            {
                _logger.LogWarning("User not found.");
                return NotFound("User not found.");
            }

            var result = await _userService.VerifyPasswordResetCode(userId, request.Code);
            if (!result.Succeeded)
            {
                _logger.LogError(
                    "Password reset code verification failed. Errors: {Errors}",
                    result.Errors
                );
                return BadRequest(
                    new { Message = "Invalid or expired code.", Errors = result.Errors }
                );
            }

            _logger.LogInformation("Password reset code verified for user {UserId}.", userId);
            return Ok(new { Message = "Code verified. You can now reset your password." });
        }

        [HttpGet("status")]
        public async Task<IActionResult> GetUserStatus()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            var user = await _userService.GetUserById(userId);
            if (user == null)
                return NotFound("User did not found.");

            var response = new UserStatusResponse
            {
                IsOnline = user.IsOnline,
                LastActiveAt = user.LastActiveAt,
            };

            return Ok(response);
        }
    }
}
