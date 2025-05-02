using System.Security.Claims;
using System.Text.Json;
using Google.Apis.Auth;
using Google.Apis.Auth.OAuth2;
using Google.Apis.Oauth2.v2;
using Google.Apis.Services;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Helper;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly IUserService _userService;

        private readonly UserManager<User> _userManager;
        private readonly SignInManager<User> _signInManager;
        private readonly ILogger<AuthController> _logger;

        private readonly IEmailService _emailService;
        private readonly JwtTokenService _jwtTokenService;

        public AuthController(
            IConfiguration configuration,
            UserManager<User> userManager,
            SignInManager<User> signInManager,
            ILogger<AuthController> logger,
            JwtTokenService jwtTokenService,
            IUserService userService,
            IEmailService emailService
        )
        {
            _emailService = emailService;
            _userManager = userManager;
            _signInManager = signInManager;
            _configuration = configuration;
            _logger = logger;
            _jwtTokenService = jwtTokenService;
            _userService = userService;
        }

        [HttpPost("send-verification-link/{email}")]
        public async Task<IActionResult> EmailVerification(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null || user.Email == null)
                return NotFound("User not found");

            var emailToken = await _userManager.GenerateEmailConfirmationTokenAsync(user);

            // Proper URL encoding
            var encodedToken = Uri.EscapeDataString(emailToken);

            var verificationLink = Url.Action(
                "VerifyEmail",
                "Auth",
                new { token = encodedToken, email = user.Email },
                protocol: Request.Scheme
            );

            if (string.IsNullOrEmpty(verificationLink))
                return BadRequest("Error generating verification link");

            _emailService.SendVerificationEmail(user.Email, verificationLink);
            return Ok("Verification email sent");
        }

        [HttpGet("verify-email")]
        public async Task<IActionResult> VerifyEmail(string token, string email)
        {
            // Validate input
            if (string.IsNullOrWhiteSpace(token) || string.IsNullOrWhiteSpace(email))
                return BadRequest("Invalid verification request");

            // Find user by email (not from JWT claims)
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return BadRequest("User not found");

            if (user.EmailConfirmed)
                return Ok("Email already verified");

            // URL decode the token
            var decodedToken = Uri.UnescapeDataString(token);

            var result = await _userManager.ConfirmEmailAsync(user, decodedToken);
            if (!result.Succeeded)
                return BadRequest("Invalid or expired token");

            return Ok("Email successfully verified");
        }

        [HttpGet("check-email-verification/{email}")]
        public async Task<IActionResult> CheckEmailVerification(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return NotFound("User not found");

            return Ok(new { EmailVerified = user.EmailConfirmed, Email = user.Email });
        }

        [HttpPost("admin-register")]
        public async Task<IActionResult> adminRegister([FromBody] RegisterRequest model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new User
            {
                UserName = model.Email,
                Email = model.Email,
                RememberMe = model.RememberMe,
                JoinedAt = DateTime.UtcNow,
            };
            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                var userResponse = UserResponse.MapToDto(user);

                var roleResult = await _userManager.AddToRoleAsync(user, "Admin");
                // Force re-fetch the user to get updated claims/roles
                user = await _userManager.FindByIdAsync(user.Id);
                var roles = await _userManager.GetRolesAsync(user);

                if (!roleResult.Succeeded)
                {
                    _logger.LogError("Failed to add user to Admin role");
                    return StatusCode(500, "Could not assign admin role");
                }
                var (accessToken, refreshToken) = await _jwtTokenService.GenerateJwtTokenAsync(
                    user,
                    _configuration
                );
                var isProduction = _configuration.GetValue<string>("Environment") == "Production";
                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = isProduction,
                    SameSite = SameSiteMode.Strict,
                    Expires = DateTime.UtcNow.AddMinutes(
                        _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                    ),
                };
                Response.Cookies.Append("RefreshToken", refreshToken, cookieOptions);

                // Send the welcome email
                if (!string.IsNullOrEmpty(user.Email))
                {
                    _emailService.SendWelcomeEmail(user.Email);
                }
                return Ok(new { token = accessToken, User = userResponse });
            }

            foreach (var error in result.Errors)
            {
                _logger.LogError($"Registration error: {error.Description}");
                ModelState.AddModelError(string.Empty, error.Description);
            }

            return BadRequest(ModelState);
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new User
            {
                UserName = model.Email,
                Email = model.Email,
                RememberMe = model.RememberMe,
                JoinedAt = DateTime.UtcNow,
            };
            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                var userResponse = UserResponse.MapToDto(user);
                // Assign the appropriate role(s) based on the registration flags
                if (model.IsDriver && model.IsCustomerService)
                {
                    return BadRequest("User cannot be both Driver and CustomerService.");
                }
                else if (model.IsDriver)
                {
                    await _userManager.AddToRoleAsync(user, "Driver");
                    userResponse.IsDriver = true;
                }
                else if (model.IsCustomerService)
                {
                    await _userManager.AddToRoleAsync(user, "CustomerService");
                    userResponse.IsCustomerService = true;
                }
                else
                {
                    await _userManager.AddToRoleAsync(user, "User");
                }
                var (accessToken, refreshToken) = await _jwtTokenService.GenerateJwtTokenAsync(
                    user,
                    _configuration
                );
                var isProduction = _configuration.GetValue<string>("Environment") == "Production";
                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = isProduction,
                    SameSite = SameSiteMode.Strict,
                    Expires = DateTime.UtcNow.AddMinutes(
                        _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                    ),
                };
                Response.Cookies.Append("RefreshToken", refreshToken, cookieOptions);

                // Send the welcome email
                if (!string.IsNullOrEmpty(user.Email))
                {
                    _emailService.SendWelcomeEmail(user.Email);
                }
                return Ok(new { token = accessToken, User = UserResponse.MapToDto(user) });
            }

            foreach (var error in result.Errors)
            {
                _logger.LogError($"Registration error: {error.Description}");
                ModelState.AddModelError(string.Empty, error.Description);
            }

            return BadRequest(ModelState);
        }

        [HttpPost("refresh-token")]
        public async Task<IActionResult> RefreshToken()
        {
            var refreshToken = Request.Cookies["RefreshToken"];
            if (string.IsNullOrEmpty(refreshToken))
                return Unauthorized("Refresh token is missing.");

            try
            {
                var user = await _jwtTokenService.ValidateRefreshTokenAsync(
                    refreshToken,
                    _configuration
                );
                if (user == null)
                    return Unauthorized("Invalid or expired refresh token.");

                // Remove the old refresh token from the database
                await _userService.RemoveRefreshToken(refreshToken);

                // Generate new tokens
                var (newAccessToken, newRefreshToken) =
                    await _jwtTokenService.GenerateJwtTokenAsync(user, _configuration);

                // Save the new refresh token in the database
                await _jwtTokenService.GenerateRefreshTokenAsync(user.Id, _configuration);
                var isProduction = _configuration.GetValue<string>("Environment") == "Production";

                // Set new Refresh Token as HTTP-only Cookie
                Response.Cookies.Append(
                    "RefreshToken",
                    newRefreshToken,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = isProduction,
                        SameSite = SameSiteMode.Strict,
                        Expires = DateTime.UtcNow.AddMinutes(
                            _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                        ),
                    }
                );

                return Ok(new { token = newAccessToken });
            }
            catch (Exception ex)
            {
                return Unauthorized($"Refresh token error: {ex.Message}");
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Validate the user credentials
            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null)
            {
                return Unauthorized("Invalid login attempt.");
            }
            var roles = await _userManager.GetRolesAsync(user);

            var result = await _userManager.CheckPasswordAsync(user, request.Password);
            if (!result)
            {
                return Unauthorized("Invalid login attempt.");
            }
            // Determine if the user is a driver (you can implement your logic for this)
            var isDriver = roles.Contains("Driver"); // Example: checking if the user has the "Driver" role

            // Map user details to DTO, passing roles and IsDriver flag separately
            var userResponse = UserResponse.MapToDto(user);
            userResponse.IsDriver = isDriver;
            // Return the token and user details

            // Generate JWT token
            var (accessToken, refreshToken) = await _jwtTokenService.GenerateJwtTokenAsync(
                user,
                _configuration
            );
            var isProduction = _configuration.GetValue<string>("Environment") == "Production";

            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = isProduction,
                SameSite = SameSiteMode.Strict,
                Expires = DateTime.UtcNow.AddMinutes(
                    _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                ),
            };
            Response.Cookies.Append("RefreshToken", refreshToken, cookieOptions);

            return Ok(new { token = accessToken, User = userResponse });
        }

        [HttpPost("forget-password")]
        public async Task<IActionResult> ForgetPassword([FromBody] ForgetPasswordRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null)
            {
                return BadRequest("Invalid Email.");
            }

            // Save the reset code in the database (expires in 10 minutes)
            await _userService.RequestForgetPassword(request.Email);

            return Ok(new { Message = "Password reset code sent to your email." });
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            var refreshToken = Request.Cookies["RefreshToken"];
            if (!string.IsNullOrEmpty(refreshToken))
            {
                await _userService.RemoveRefreshToken(refreshToken);
            }

            await _signInManager.SignOutAsync();
            return Ok("Successfully logged out.");
        }

        [HttpGet("user")]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
        public async Task<IActionResult> GetUserAsync()
        {
            // Log available claims
            if (User.Identity?.IsAuthenticated != true)
            {
                return Unauthorized(new { message = "User is not authenticated" });
            }

            var claimsIdentity = User.Identity as ClaimsIdentity;

            // Access the claims from HttpContext.User

            if (claimsIdentity == null)
            {
                return Unauthorized(new { message = "No claims found" });
            }

            // Extract claims (e.g., user ID, email)
            var userIdClaim = claimsIdentity.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (userIdClaim == null)
            {
                return Unauthorized(new { message = "User ID claim is missing" });
            }

            // Perform business logic, such as fetching user data from the database
            var user = await _userManager.FindByIdAsync(userIdClaim);

            if (user == null)
            {
                return NotFound(new { message = "User not found" });
            }

            var roles = await _userManager.GetRolesAsync(user);
            // Determine if the user is a driver (you can implement your logic for this)
            var isDriver = roles.Contains("Driver"); // Example: checking if the user has the "Driver" role

            // Map user details to DTO, passing roles and IsDriver flag separately
            var userResponse = UserResponse.MapToDto(user);
            userResponse.IsDriver = isDriver;
            // Return the token and user details
            return Ok(new { user = userResponse });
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
            if (request.Email == null)
            {
                return BadRequest("Email is required.");
            }
            // Get the authenticated user's ID from the token
            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null)
            {
                _logger.LogWarning("User not found.");
                return BadRequest("User not found.");
            }

            var result = await _userService.VerifyPasswordResetCode(user.Id, request.Code);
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

            _logger.LogInformation("Password reset code verified for user {UserId}.", user.Id);
            return Ok(new { Message = "Code verified. You can now reset your password." });
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetForgottenPassword(
            [FromBody] ResetPasswordRequest request
        )
        {
            if (!ModelState.IsValid)
                return BadRequest("Invalid request.");
            if (request.Email == null)
            {
                return BadRequest("Email is required.");
            }
            // Get the authenticated user's ID from the token
            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null)
            {
                _logger.LogWarning("User not found.");
                return BadRequest("User not found.");
            }

            // Reset the password
            var result = await _userManager.RemovePasswordAsync(user);
            if (!result.Succeeded)
                return BadRequest("Failed to remove old password.");

            await _userManager.AddPasswordAsync(user, request.NewPassword);
            return Ok(new { Message = "Your password has been reset successfully." });
        }

        [HttpPost("telegram")]
        public async Task<IActionResult> AuthenticateByTelegram(
            [FromBody] TelegramAuthRequest request
        )
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (String.IsNullOrEmpty(request.UserName))
            {
                return BadRequest("Telegram Id and Name should not be empty.");
            }

            var user = _userManager
                .Users.Where(user => user.TelegramId == request.Id)
                .FirstOrDefault();
            if (user != null)
            {
                await _signInManager.SignInAsync(user, isPersistent: false);

                var (accessToken, refreshToken) = await _jwtTokenService.GenerateJwtTokenAsync(
                    user,
                    _configuration
                );
                var isProduction = _configuration.GetValue<string>("Environment") == "Production";

                Response.Cookies.Append(
                    "RefreshToken",
                    refreshToken,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = isProduction,
                        SameSite = SameSiteMode.Strict,
                        Expires = DateTime.UtcNow.AddMinutes(
                            _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                        ),
                    }
                );
                var roles = await _userManager.GetRolesAsync(user);
                // Determine if the user is a driver (you can implement your logic for this)
                var isDriver = roles.Contains("Driver"); // Example:checking if the user has the "Driver" role

                // Map user details to DTO, passing roles and IsDriver flag separately
                var userResponse = UserResponse.MapToDto(user);
                userResponse.IsDriver = isDriver;

                return Ok(new { token = accessToken, user = userResponse });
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
                    JoinedAt = DateTime.UtcNow,
                    // Should be handled later, wrong email address to avoid invalid email error
                    Email = $"{request.UserName}@example.com",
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

                    var currentRoles = await _userManager.GetRolesAsync(newUser);
                    var rolesToRemove = currentRoles
                        .Where(role => role == "Driver" || role == "Customer Service")
                        .ToList();

                    foreach (var role in rolesToRemove)
                    {
                        await _userManager.RemoveFromRoleAsync(newUser, role);
                    }
                    await _signInManager.SignInAsync(newUser, false);
                }
                catch (Exception ex)
                {
                    Console.WriteLine(ex);
                }
                var roles = await _userManager.GetRolesAsync(newUser);
                // Determine if the user is a driver (you can implement your logic for this)
                var isDriver = roles.Contains("Driver"); // Example: checking if the user has the "Driver" role

                // Map user details to DTO, passing roles and IsDriver flag separately
                var userResponse = UserResponse.MapToDto(newUser);
                userResponse.IsDriver = isDriver;
                var (accessToken, refreshToken) = await _jwtTokenService.GenerateJwtTokenAsync(
                    newUser,
                    _configuration
                );
                var isProduction = _configuration.GetValue<string>("Environment") == "Production";

                Response.Cookies.Append(
                    "RefreshToken",
                    refreshToken,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = isProduction,
                        SameSite = SameSiteMode.Strict,
                        Expires = DateTime.UtcNow.AddMinutes(
                            _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                        ),
                    }
                );
                if (newUser.Email != null)
                {
                    _emailService.SendWelcomeEmail(newUser.Email);
                }
                return Ok(new { token = accessToken, user = userResponse });
            }
        }

        [HttpPost("google")]
        public async Task<IActionResult> AuthenticateByGoogle([FromBody] GoogleAuthRequest request)
        {
            try
            {
                _logger.LogInformation("******* Received Google auth request");

                if (string.IsNullOrEmpty(request?.TokenId))
                    return BadRequest("Authorization code is required");

                // Step 1: Exchange the authorization code for an ID token
                var idToken = await ExchangeCodeForIdTokenAsync(request.TokenId);
                if (string.IsNullOrEmpty(idToken))
                    return Unauthorized("Failed to retrieve ID token");

                // Step 2: Validate the ID token
                var payload = await GoogleJsonWebSignature.ValidateAsync(idToken);
                if (payload == null)
                    return Unauthorized("Invalid Google token");

                _logger.LogInformation("******* Token successfully verified");

                // Step 3: Find or create the user in the database
                var user = await _userManager.FindByEmailAsync(payload.Email);
                bool isNewUser = false;

                if (user == null)
                {
                    isNewUser = true;
                    user = new User
                    {
                        Email = payload.Email,
                        FirstName = payload.GivenName,
                        LastName = payload.FamilyName,
                        UserName = payload.Email,
                        ProfileImageUrl = payload.Picture,
                        GoogleId = payload.Subject,
                        JoinedAt = DateTime.UtcNow,
                    };

                    var createResult = await _userManager.CreateAsync(user);
                    if (!createResult.Succeeded)
                        return BadRequest(createResult.Errors);

                    await _userManager.AddToRoleAsync(user, "User");
                }

                var (accessToken, refreshToken) = await _jwtTokenService.GenerateJwtTokenAsync(
                    user,
                    _configuration
                );

                var isProduction = _configuration.GetValue<string>("Environment") == "Production";
                Response.Cookies.Append(
                    "RefreshToken",
                    refreshToken,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = isProduction,
                        SameSite = SameSiteMode.Lax,
                        Expires = DateTime.UtcNow.AddMinutes(
                            _configuration.GetValue<int>("JwtSettings:RefreshTokenLifetimeMinutes")
                        ),
                    }
                );

                await _signInManager.SignInAsync(user, false);

                // Send welcome email if the user is new
                if (isNewUser && !string.IsNullOrEmpty(user.Email))
                    _emailService.SendWelcomeEmail(user.Email);

                return Ok(new { token = accessToken, user = UserResponse.MapToDto(user) });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Google authentication failed");
                return Unauthorized(new { message = ex.Message });
            }
        }

        private async Task<string> ExchangeCodeForIdTokenAsync(string authorizationCode)
        {
            using var client = new HttpClient();

            var values = new Dictionary<string, string>
            {
                { "code", authorizationCode },
                {
                    "client_id",
                    _configuration["Authentication:Google:ClientId"]
                        ?? throw new ArgumentNullException("Authentication:Google:ClientId")
                },
                {
                    "client_secret",
                    _configuration["Authentication:Google:ClientSecret"]
                        ?? throw new ArgumentNullException("Authentication:Google:ClientSecret")
                },
                { "redirect_uri", "postmessage" }, // or your actual redirect URI
                { "grant_type", "authorization_code" },
            };

            var content = new FormUrlEncodedContent(values);
            var response = await client.PostAsync("https://oauth2.googleapis.com/token", content);
            var responseString = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError("Error exchanging authorization code: {0}", responseString);
                throw new ArgumentNullException("Error exchanging authorization code");
            }

            var tokenResponse = JsonSerializer.Deserialize<GoogleTokenResponse>(responseString);
            if (tokenResponse == null || string.IsNullOrEmpty(tokenResponse.IdToken))
            {
                throw new InvalidOperationException("Failed to retrieve a valid ID token.");
            }
            return tokenResponse.IdToken;
        }
    }
}
