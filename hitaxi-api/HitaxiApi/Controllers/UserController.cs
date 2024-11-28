using System.Text.RegularExpressions;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    // [Authorize(AuthenticationSchemes = CookieAuthenticationDefaults.AuthenticationScheme)] 
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UserController : ControllerBase
    {        private readonly UserManager<User> _userManager;
         
            private const string AuthSchemes = CookieAuthenticationDefaults.AuthenticationScheme;
  
            private readonly ILogger<UserController> _logger;

            public UserController(
                ILogger<UserController> logger, UserManager<User> userManager)
            {
                _logger = logger;
                _userManager = userManager;
            }

            [HttpPut("setup-profile")]
            public async Task<IActionResult> UpdateUser([FromBody] UpdateUserRequest request)
            {
                if (!ModelState.IsValid)
                {
                    _logger.LogWarning("Invalid request: {Request}", request);
                    return BadRequest("Invalid request.");
                }

                // Get the current user
                var userEmail = request.Email;
                if (string.IsNullOrWhiteSpace(userEmail))
                {
                    _logger.LogWarning("Email not provided in the request.");
                    return BadRequest("Email is required.");
                }
                var user = await _userManager.FindByEmailAsync(userEmail);
                if (user == null)
                {
                    _logger.LogWarning("User not found for email: {userEmail}", userEmail);
                    return NotFound("User not found.");
                }

                // Validation for input fields
                if (!string.IsNullOrWhiteSpace(request.Email))
                {
                    if (!Regex.IsMatch(request.Email, @"^[^@\s]+@[^@\s]+\.[^@\s]+$"))
                    {
                        _logger.LogWarning("Invalid email format: {Email}", request.Email);
                        return BadRequest("Invalid email format.");
                    }
                }

                if (request.DateOfBirth != null && !DateTime.TryParse(request.DateOfBirth, out _))
                {
                    _logger.LogWarning("Invalid date of birth format: {DateOfBirth}", request.DateOfBirth);
                    return BadRequest("Invalid date of birth format.");
                }

                // Update user properties
                if (!string.IsNullOrWhiteSpace(request.FirstName)) user.FirstName = request.FirstName;
                if (!string.IsNullOrWhiteSpace(request.LastName)) user.LastName = request.LastName;
                if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl)) user.ProfileImageUrl = request.ProfileImageUrl;
                if (!string.IsNullOrWhiteSpace(request.PhoneNumber)) user.PhoneNumber = request.PhoneNumber;
                if (!string.IsNullOrWhiteSpace(request.Gender)) user.Gender = request.Gender;
                if (!string.IsNullOrWhiteSpace(request.DateOfBirth)) user.DateOfBirth = request.DateOfBirth;

                // Optional: Update email and validate it
                

                // Save changes
                var result = await _userManager.UpdateAsync(user);
                if (!result.Succeeded)
                {
                    var errors = result.Errors.Select(e => e.Description).ToList();
                    _logger.LogError("Update failed. Errors: {Errors}", errors);
                    return BadRequest(new { Message = "Update failed.", Errors = errors });
                }

                // Return the updated user data
                _logger.LogInformation("User {UserId} successfully updated", userEmail);
                return Ok(new { Success = true, Message = "Your User Data has been Updated successfully." });
            }
        
            [HttpPut("edit-profile")]
            public async Task<IActionResult> EditUser([FromBody] EditUserProfile request)
            {
                if (!ModelState.IsValid)
                {
                    _logger.LogWarning("Invalid request: {Request}", request);
                    return BadRequest("Invalid request.");
                }

                // Get the current user
                var userEmail = request.Email;
                if (string.IsNullOrWhiteSpace(userEmail))
                {
                    _logger.LogWarning("Email not provided in the request.");
                    return BadRequest("Email is required.");
                }
                var user = await _userManager.FindByEmailAsync(userEmail);
                if (user == null)
                {
                    _logger.LogWarning("User not found for email: {userEmail}", userEmail);
                    return NotFound("User not found.");
                }

                // Validation for input fields
                if (!string.IsNullOrWhiteSpace(request.Email))
                {
                    if (!Regex.IsMatch(request.Email, @"^[^@\s]+@[^@\s]+\.[^@\s]+$"))
                    {
                        _logger.LogWarning("Invalid email format: {Email}", request.Email);
                        return BadRequest("Invalid email format.");
                    }
                }

                if (request.DateOfBirth != null && !DateTime.TryParse(request.DateOfBirth, out _))
                {
                    _logger.LogWarning("Invalid date of birth format: {DateOfBirth}", request.DateOfBirth);
                    return BadRequest("Invalid date of birth format.");
                }

                // Update user properties
                if (!string.IsNullOrWhiteSpace(request.FirstName)) user.FirstName = request.FirstName;
                if (!string.IsNullOrWhiteSpace(request.LastName)) user.LastName = request.LastName;
                if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl)) user.ProfileImageUrl = request.ProfileImageUrl;
                if (!string.IsNullOrWhiteSpace(request.PhoneNumber)) user.PhoneNumber = request.PhoneNumber;
                if (!string.IsNullOrWhiteSpace(request.Gender)) user.Gender = request.Gender;
                if (!string.IsNullOrWhiteSpace(request.Language)) user.Language = request.Language;
                if (!string.IsNullOrWhiteSpace(request.Country)) user.Country = request.Country;
                if (!string.IsNullOrWhiteSpace(request.DateOfBirth)) user.DateOfBirth = request.DateOfBirth;

                // Optional: Update email and validate it
                

                // Save changes
                var result = await _userManager.UpdateAsync(user);
                if (!result.Succeeded)
                {
                    var errors = result.Errors.Select(e => e.Description).ToList();
                    _logger.LogError("Update failed. Errors: {Errors}", errors);
                    return BadRequest(new { Message = "Update failed.", Errors = errors });
                }

                // Return the updated user data
                _logger.LogInformation("User {UserId} successfully updated", userEmail);
                return Ok(new { Success = true, Message = "Your User Data has been Updated successfully." });
            }
        

            [HttpPost("reset-password")]
            public async Task<IActionResult> CreateNewPassword([FromBody] ResetPasswordRequest request)
            {
                if (!ModelState.IsValid)
                    return BadRequest("Invalid request.");
                _logger.LogWarning("Here");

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
