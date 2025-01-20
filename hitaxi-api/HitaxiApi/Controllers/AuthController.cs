using System.Security.Claims;
using Google.Apis.Auth.OAuth2;
using Google.Apis.Oauth2.v2;
using Google.Apis.Services;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Helper;
using HitaxiApi.Models;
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
        private readonly UserManager<User> _userManager;
        private readonly SignInManager<User> _signInManager;
        private readonly ILogger<AuthController> _logger;

        private readonly JwtTokenService _jwtTokenService;

        public AuthController(
            IConfiguration configuration,
            UserManager<User> userManager,
            SignInManager<User> signInManager,
            ILogger<AuthController> logger,
            JwtTokenService jwtTokenService
        )
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _configuration = configuration;
            _logger = logger;
            _jwtTokenService = jwtTokenService;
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
                JoinedAt = DateTime.Now
            };
            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                var userResponse = UserResponse.MapToDto(user);
                // Assign the appropriate role(s) based on the registration flags
                if (model.IsDriver)
                {
                    await _userManager.AddToRoleAsync(user, "Driver");
                    userResponse.IsDriver = true;

                }

                else if (model.IsCustomerService)
                {
                    await _userManager.AddToRoleAsync(user, "CustomerService");
                }
                else
                {
                    // Default role for new users
                    await _userManager.AddToRoleAsync(user, "User");
                }

                var token = _jwtTokenService.GenerateJwtTokenAsync(user, _configuration);
                return Ok(new { token=token.Result, user = userResponse });
            }

            foreach (var error in result.Errors)
            {
                _logger.LogError($"Registration error: {error.Description}");
                ModelState.AddModelError(string.Empty, error.Description);
            }

            return BadRequest(ModelState);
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

            var result = await _userManager.CheckPasswordAsync(user, request.Password);
            if (!result)
            {
                return Unauthorized("Invalid login attempt.");
            }

            var roles = await _userManager.GetRolesAsync(user);
            // Determine if the user is a driver (you can implement your logic for this)
            var isDriver = roles.Contains("Driver"); // Example: checking if the user has the "Driver" role

             // Map user details to DTO, passing roles and IsDriver flag separately
            var userResponse = UserResponse.MapToDto(user);
            userResponse.IsDriver = isDriver;
            // Generate JWT token
            var token = _jwtTokenService.GenerateJwtTokenAsync(user, _configuration);
            return Ok(new 
                { 
                    token = token.Result, 
                    user = userResponse // The DTO now includes roles and IsDriver
                });        
            }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();
            return Ok("Logout successful");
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
            var user = _userManager.FindByIdAsync(userIdClaim).Result;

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
            return Ok(new 
                { 
                    user = userResponse 
                });        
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
                var token = _jwtTokenService.GenerateJwtTokenAsync(user, _configuration);

                return Ok(new { token=token.Result, user = UserResponse.MapToDto(user) });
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

                    await _signInManager.SignInAsync(newUser, false);
                }
                catch (Exception ex)
                {
                    Console.WriteLine(ex);
                }

                var token = _jwtTokenService.GenerateJwtTokenAsync(newUser, _configuration);
                return Ok(new { token=token.Result, user = UserResponse.MapToDto(newUser) });
            }
        }

        [HttpPost("google")]
        public async Task<IActionResult> AuthenticateByGoogle([FromBody] GoogleAuthRequest request)
        {
            try
            {
                var credential = GoogleCredential.FromAccessToken(request.AccessToken);
                var service = new Oauth2Service(
                    new BaseClientService.Initializer()
                    {
                        HttpClientInitializer = credential,
                        ApplicationName = "HiTaxi",
                    }
                );

                var userinfo = await service.Userinfo.Get().ExecuteAsync();
                var user = new User
                {
                    Email = userinfo.Email,
                    FirstName = userinfo.GivenName,
                    LastName = userinfo.FamilyName,
                    UserName = userinfo.Email,
                    ProfileImageUrl = userinfo.Picture,
                    GoogleId = userinfo.Id,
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
    }
}
