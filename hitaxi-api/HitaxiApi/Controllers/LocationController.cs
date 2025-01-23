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
    public class LocationController : ControllerBase
    {
        private readonly ILogger<UserController> _logger;
        private readonly IUserService _userService;
        private readonly UserManager<User> _userManager;
        private readonly ILocationService _locationService;


        public LocationController(
            ILogger<UserController> logger,
            IUserService userService,
            ILocationService locationService,
            UserManager<User> userManager
        )
        {
            _logger = logger;
            _userService = userService;
            _locationService = locationService;
            _userManager = userManager;

        }

        // Endpoint to set up the user profile
        [HttpPost]
        public async Task<IActionResult> SendLocation([FromBody] SendLocationRequest request)
        {
             var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });
            var location = await _locationService.SendLocation(request, userId);
            if(location == null){
               return BadRequest(
                new {Message = "The location did not recieved." }
            );
            }
            return Ok(
                new { Success = true, Message = "The Location has been updated." }
            );
        }

        [HttpGet("driver/{driverId}")]
        public async Task<IActionResult> GetDriverLocation(string userId)
        {
            var user = await _userManager.FindByIdAsync(userId);
              if (user == null)
                return Unauthorized(new { Message = "Did Not Found The User." });

            var location = await _locationService.GetUserLastAsync(user.Id);
            if (location == null)
                return NotFound(new { Message = "Location not found." });
            var response = LocationResponse.MapToDto(location);

            return Ok(
                response
            );
        }

        // Endpoint to edit user profile
        [HttpGet]
        public async Task<IActionResult> GetLatestLocation()
        {
           
            var userId = await _userService.GetUserIdFromTokenAsync(User);
              if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var location = await _locationService.GetUserLastAsync(userId);
            if (location == null)
                return NotFound(new { Message = "Location not found." });
            var response = LocationResponse.MapToDto(location);

            return Ok(
                response
            );
        }

        

    }
}
