using Google.Apis.Auth.OAuth2;
using Google.Apis.Oauth2.v2;
using Google.Apis.Services;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {        private readonly UserManager<User> _userManager;

        public UserController(
            UserManager<User> userManager)
        {
            _userManager = userManager;
        }


        [Authorize(Policy = "IsAuthenticated")]
        [HttpPost("setup-profile")]
        public async Task<IActionResult> UpdateUser([FromBody] UpdateUserRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest("Invalid request.");

            // Get the current user
            var userId = User.Identity?.Name;
            if (userId == null)
                return Unauthorized("User not found.");

            var user = await _userManager.FindByNameAsync(userId);
            if (user == null)
                return NotFound("User not found.");

            // Update user properties
            if (!string.IsNullOrWhiteSpace(request.FirstName)) user.FirstName = request.FirstName;
            if (!string.IsNullOrWhiteSpace(request.LastName)) user.LastName = request.LastName;
            if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl)) user.ProfileImageUrl = request.ProfileImageUrl;
            // if (!string.IsNullOrWhiteSpace(request.Gender)) user.Gender = request.Gender;
            // if (!string.IsNullOrWhiteSpace(request.DateOfBirth)) user.DateOfBirth = request.DateOfBirth;
            // if (!string.IsNullOrWhiteSpace(request.PhoneNumber)) user.ProfileImageUrl = request.PhoneNumber;

            // Optional: Update email and validate it
            
            if (!string.IsNullOrWhiteSpace(request.Email))
            {
                var existingUser = await _userManager.FindByEmailAsync(request.Email);
                if (existingUser != null && existingUser.Id != user.Id)
                    return Conflict("Email is already in use.");
                user.Email = request.Email;
                user.UserName = request.Email; // Update username if it is tied to email
            }

            // Save changes
            var result = await _userManager.UpdateAsync(user);
            if (!result.Succeeded)
            {
                var errors = result.Errors.Select(e => e.Description).ToList();
                return BadRequest(new { Message = "Update failed.", Errors = errors });
            }

            // Return the updated user data
            return Ok(UserResponse.MapToDto(user));
        }

        [Authorize(Policy = "IsAuthenticated")]
        [HttpPost("reset-password")]
        public async Task<IActionResult> CreateNewPassword([FromBody] ResetPasswordRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest("Invalid request.");

           // Get the authenticated user from the cookie
            var user = await _userManager.GetUserAsync(User);
            if (user == null)
                return Unauthorized("User not found. Please ensure you are logged in.");

            // Update password logic here
           // Remove the old password (if exists)
            var removePasswordResult = await _userManager.RemovePasswordAsync(user);
            if (!removePasswordResult.Succeeded)
            {
                var errors = removePasswordResult.Errors.Select(e => e.Description).ToList();
                return BadRequest(new { Message = "Failed to reset password.", Errors = errors });
            }

            // Add the new password
            var addPasswordResult = await _userManager.AddPasswordAsync(user, request.NewPassword);
            if (!addPasswordResult.Succeeded)
            {
                var errors = addPasswordResult.Errors.Select(e => e.Description).ToList();
                return BadRequest(new { Message = "Failed to set new password.", Errors = errors });
            }

            return Ok(new { Message = "Your password has been reset successfully." });
        }

        
    }

}
