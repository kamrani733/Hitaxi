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
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Net.Mail;
using System.Security.Claims;
using System.Text;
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

        // [HttpPost("register")]
        // public async Task<IActionResult> Register([FromBody] RegisterRequest model)
        // {

        //     if (!ModelState.IsValid)
        //         return BadRequest(ModelState);

        //     var user = new User { UserName = model.Email, Email = model.Email };
        //     var result = await _userManager.CreateAsync(user, model.Password);

        //     if (result.Succeeded)
        //     {
        //         await _userManager.AddToRoleAsync(user, model.IsDriver ? "Driver" : "User");
        //         await _signInManager.SignInAsync(user, isPersistent: false);

        //         var newUser = await _userManager.GetUserAsync(User);
        //         return Ok(UserResponse.MapToDto(newUser));
        //     }

        //     foreach (var error in result.Errors)
        //     {
        //         _logger.LogError($"Registration error: {error.Description}");

        //         ModelState.AddModelError(string.Empty, error.Description);
        //     }
        //     return BadRequest(ModelState);
        // }


        // [HttpPost("login")]
        // public async Task<IActionResult> Login([FromBody] LoginRequest request)
        // {
        //     if (!ModelState.IsValid)
        //         return BadRequest(ModelState);

        //     var result = await _signInManager.PasswordSignInAsync(request.Email, request.Password, request.RememberMe, lockoutOnFailure: false);
        //     if (result.Succeeded)
        //     {
        //         var user = await _userManager.GetUserAsync(User);
        //         return Ok(UserResponse.MapToDto(user));
        //     }
        //     if (result.IsLockedOut)
        //     {
        //         return BadRequest("User account locked out.");
        //     }
        //     else
        //     {
        //         return Unauthorized("Invalid login attempt.");
        //     }
        // }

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

                var token = GenerateJwtToken(user); // Generate JWT token
                return Ok(new { token, user = UserResponse.MapToDto(user) });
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

            var result = await _signInManager.PasswordSignInAsync(request.Email, request.Password, request.RememberMe, lockoutOnFailure: false);

            if (result.Succeeded)
            {
                var user = await _userManager.FindByEmailAsync(request.Email); // Ensure user is retrieved correctly
                var token = GenerateJwtToken(user); // Generate JWT token
                return Ok(new { token, user = UserResponse.MapToDto(user) });
            }

            if (result.IsLockedOut)
            {
                return BadRequest("User account locked out.");
            }

            return Unauthorized("Invalid login attempt.");
        }

    
        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();
            return Ok("Logout successful");
        }

        private string GenerateJwtToken(User user)
                {
                    var jwtSettings = _configuration.GetSection("JwtSettings");
                    var secretKey = jwtSettings.GetValue<string>("SecretKey");
                    var issuer = jwtSettings.GetValue<string>("Issuer");
                    var audience = jwtSettings.GetValue<string>("Audience");

                    var claims = new[]
                    {
                        new Claim(ClaimTypes.NameIdentifier, user.Id),
                        new Claim(ClaimTypes.Name, user.UserName),
                        new Claim(ClaimTypes.Email, user.Email),
                    };

                    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
                    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

                    var token = new JwtSecurityToken(
                        issuer: issuer,
                        audience: audience,
                        claims: claims,
                        expires: DateTime.Now.AddDays(1),
                        signingCredentials: creds
                    );

                    return new JwtSecurityTokenHandler().WriteToken(token);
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

    }
}
