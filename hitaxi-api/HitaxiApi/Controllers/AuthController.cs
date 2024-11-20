using Google.Apis.Auth.OAuth2;
using Google.Apis.Oauth2.v2;
using Google.Apis.Services;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using System.Linq;
using System.Net.Mail;
using System.Threading.Tasks;

namespace HitaxiApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly UserManager<User> _userManager;
        private readonly SignInManager<User> _signInManager;
        private readonly ILogger<AuthController> _logger;

        public AuthController(
            IConfiguration configuration,
            UserManager<User> userManager,
            SignInManager<User> signInManager,
            ILogger<AuthController> logger)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _configuration = configuration;
            _logger = logger;

        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest model)
        {
       
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new User { UserName = model.Email, Email = model.Email };
            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                await _userManager.AddToRoleAsync(user, model.IsDriver ? "Driver" : "User");
                await _signInManager.SignInAsync(user, isPersistent: false);

                var newUser = await _userManager.GetUserAsync(User);
                return Ok(UserResponse.MapToDto(newUser));
            }

            foreach (var error in result.Errors)
            {
                _logger.LogError($"Registration error: {error.Description}");

                ModelState.AddModelError(string.Empty, error.Description);
            }
            return BadRequest(ModelState);
        }


        [HttpPost("update-user")]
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

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result = await _signInManager.PasswordSignInAsync(request.Email, request.Password, request.RememberMe, lockoutOnFailure: false);
            if (result.Succeeded)
            {
                var user = await _userManager.GetUserAsync(User);
                return Ok(UserResponse.MapToDto(user));
            }
            if (result.IsLockedOut)
            {
                return BadRequest("User account locked out.");
            }
            else
            {
                return Unauthorized("Invalid login attempt.");
            }
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();
            return Ok(new { Message = "Logout successful" });
        }

        [HttpGet("user")]
        public async Task<IActionResult> GetUser()
        {
            var userId = User.Identity?.Name;

            if (userId == null)
            {
                return Unauthorized();
            }

            var user = await _userManager.FindByNameAsync(userId);

            if (user == null)
            {
                return NotFound();
            }

            return Ok(UserResponse.MapToDto(user));
        }

        [HttpPost("telegram")]
        public async Task<IActionResult> AuthenticateByTelegram([FromBody] TelegramAuthRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (String.IsNullOrEmpty(request.UserName))
            {
                return BadRequest("Telegram Id and Name should not be empty.");
            }

            var user = _userManager.Users.Where(user => user.TelegramId == request.Id).FirstOrDefault();
            if (user != null)
            {
                await _signInManager.SignInAsync(user, isPersistent: false);
                return Ok(UserResponse.MapToDto(user));
            }
            else
            {
                var newUser = new User
                {
                    TelegramId = request.Id,
                    FirstName = request.FirstName,
                    LastName = request.LastName,
                    UserName = request.UserName,
                    ProfileImageUrl = request.PhotoUrl,

                    // Should be handled later, wrong email address to avoid invalid email error
                    Email = $"{request.UserName}@example.com"
                };

                try
                {
                    var createResult = await _userManager.CreateAsync(newUser);
                    if (!createResult.Succeeded)
                    {
                        foreach (var error in createResult.Errors)
                        {
                            Console.WriteLine($"Error: {error.Description}");
                        }
                        return BadRequest(createResult.Errors);
                    }

                    var roleResult = await _userManager.AddToRoleAsync(newUser, "User");
                    if (!roleResult.Succeeded)
                    {
                        foreach (var error in roleResult.Errors)
                        {
                            Console.WriteLine($"Error: {error.Description}");
                        }
                        return BadRequest(roleResult.Errors);
                    }

                    await _signInManager.SignInAsync(newUser, false);
                }
                catch (Exception ex)
                {
                    Console.WriteLine(ex);
                }

                return Ok(UserResponse.MapToDto(newUser));
            }
        }

        [HttpPost("google")]
        public async Task<IActionResult> AuthenticateByGoogle([FromBody] GoogleAuthRequest request)
        {
            try
            {
                var credential = GoogleCredential.FromAccessToken(request.AccessToken);
                var service = new Oauth2Service(new BaseClientService.Initializer()
                {
                    HttpClientInitializer = credential,
                    ApplicationName = "HiTaxi",
                });

                var userinfo = await service.Userinfo.Get().ExecuteAsync();
                var user = new User
                {
                    Email = userinfo.Email,
                    FirstName = userinfo.GivenName,
                    LastName = userinfo.FamilyName,
                    UserName = userinfo.Email,
                    ProfileImageUrl = userinfo.Picture,
                    GoogleId = userinfo.Id
                };

                var userFromDb = await _userManager.FindByEmailAsync(user.Email);
                if (userFromDb != null)
                {
                    await _signInManager.SignInAsync(userFromDb, false);
                    return Ok(UserResponse.MapToDto(userFromDb));
                }

                var createResult = await _userManager.CreateAsync(user);
                if (!createResult.Succeeded)
                {
                    foreach (var error in createResult.Errors)
                    {
                        Console.WriteLine($"Error: {error.Description}");
                    }
                    return BadRequest(createResult.Errors);
                }

                var roleResult = await _userManager.AddToRoleAsync(user, "User");
                if (!roleResult.Succeeded)
                {
                    foreach (var error in roleResult.Errors)
                    {
                        Console.WriteLine($"Error: {error.Description}");
                    }
                    return BadRequest(roleResult.Errors);
                }

                await _signInManager.SignInAsync(user, false);
                return Ok(user);
            }
            catch (Exception ex)
            {
                return Unauthorized(ex);
            }
        }
        

        [HttpPost("reset-password")]
        public async Task<IActionResult> CreateNewPassword([FromBody] ResetPasswordRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest("Invalid request.");

            // Find user by email
            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null)
                return BadRequest("User not found.");

            // Verify the reset code (if applicable)
            var isTokenValid = await _userManager.VerifyUserTokenAsync(user, _userManager.Options.Tokens.PasswordResetTokenProvider, "ResetPassword", request.ResetCode);
            if (!isTokenValid)
                return BadRequest("Invalid or expired reset code.");

            // Update the password
            var result = await _userManager.ResetPasswordAsync(user, request.ResetCode, request.NewPassword);
            if (!result.Succeeded)
            {
                var errors = result.Errors.Select(e => e.Description).ToList();
                return BadRequest(new { Message = "Password update failed.", Errors = errors });
            }

            return Ok(new { Message = "Your password has been updated successfully." });
        }

        
        [HttpPost("send-verification-code")]
        public async Task<IActionResult> SendVerificationCode([FromBody] EmailRequest emailRequest)
        {
            if (string.IsNullOrWhiteSpace(emailRequest.Email))
                return BadRequest("Email is required.");

            // Check if the user exists
            var user = await _userManager.FindByEmailAsync(emailRequest.Email);
            if (user == null)
                return NotFound("User not found.");

            // Generate a verification code
            var verificationCode = new Random().Next(100000, 999999).ToString();

            // Send the email (Use a real email service here)
            try
            {
                var mailMessage = new MailMessage
                {
                    From = new MailAddress("your-email@example.com"), // Your email address
                    Subject = "Password Reset Verification Code",
                    Body = $"Your verification code is: {verificationCode}",
                    IsBodyHtml = false,
                };
                mailMessage.To.Add(emailRequest.Email);

                using var smtpClient = new SmtpClient("smtp.example.com") // Your SMTP server
                {
                    Port = 587,
                    Credentials = new System.Net.NetworkCredential("your-email@example.com", "your-password"),
                    EnableSsl = true,
                };
                await smtpClient.SendMailAsync(mailMessage);

                // Save the code in the user's claims or a temporary cache
                user.SecurityStamp = verificationCode; // Temporary storage, replace with a secure method
                await _userManager.UpdateAsync(user);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error sending email: {ex.Message}");
                return StatusCode(500, "Error sending email.");
            }

            return Ok("Verification code sent successfully.");
        }
        }
}
