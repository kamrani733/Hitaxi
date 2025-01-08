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
    public class NotificationController : ControllerBase
    {
        private readonly WebPushService _webPushService;
        private readonly INotificationService _notificationService;
        private readonly IUserService _userService;

        private readonly UserManager<User> _userManager;

        public NotificationController(
            UserManager<User> userManager,
            INotificationService notificationService,
            IUserService userService,
            WebPushService webPushService
        )
        {
            _userManager = userManager;
             _webPushService = webPushService;
            _notificationService =
                notificationService ?? throw new ArgumentNullException(nameof(notificationService));
            _userService = userService ?? throw new ArgumentNullException(nameof(userService));
        }

        [HttpPost]
        [Route("send")]
        public async Task<IActionResult> SendNotification([FromBody] NotificationRequest request)
        {
            try
            {
                // Await the asynchronous call to get the user
                var user = await _userManager.GetUserAsync(User);       
                if (user == null){
                    return BadRequest($"Error:User Is not Authenticated");
                }
                // Pass the user to the WebPushService
                _webPushService.SendNotification(user, request.Payload);

                return Ok("Notification sent successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateNotification(
            [FromBody] CreateNotificationRequest request
        )
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var notification = await _notificationService.CreateNotificationAsync(userId, request);
            var response = NotificationResponse.MapToDto(notification);

            return Ok(response);
        }

        [HttpPut("{Notificationid}")]
        public async Task<IActionResult> UpdateNotification(
            [FromBody] EditNotificationRequest request,
            string Notificationid
        )
        {
            var notification = await _notificationService.UpdateNotificationAsync(
                Notificationid,
                request
            );

            if (notification == null)
                return NotFound(new { error = "Notification not found." });

            var response = NotificationResponse.MapToDto(notification);
            return response != null ? Ok(response) : NotFound();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNotification(string id)
        {
            var deleted = await _notificationService.DeleteNotificationAsync(id);
            return deleted ? Ok() : NotFound();
        }

        [HttpGet]
        public async Task<IActionResult> GetNotificationsForUser()
        {
            // Retrieve the userId from the authenticated user
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                            return Unauthorized(new { Message = "User not authenticated." });

            // Get the list of notifications for the user
            var notifications = await _notificationService.GetNotificationsByUserIdAsync(userId);

            // If no notifications found, return an empty list or handle the case accordingly
            if (notifications == null || notifications.Count == 0)
            {
                // Return a custom message if no notifications are available
                return NotFound(new { Message = "No notifications available for this user." });
            }

            // Map the list of notifications to a list of ConversationResponse DTOs
            var response = notifications
                .Select(notification => NotificationResponse.MapToDto(notification)) // Use MapToDto to map each Notification
                .ToList();

            // Return the mapped response
            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetNotificationById(string id)
        {
            var notification = await _notificationService.GetNotificationByIdAsync(id);
            if (notification == null)
                return NotFound(new { error = "Notification not found." });

            var response = NotificationResponse.MapToDto(notification);
            return notification != null ? Ok(response) : NotFound();
        }

        [HttpGet("setting")]
        public async Task<IActionResult> GetNotificationSetting()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var notificationSetting = await _notificationService.GetNotificationSettingAsync(
                userId
            );
            if (notificationSetting == null)
                return NotFound(new { error = "Notification not found." });

            var response = NotificationSettingResponse.MapToDto(notificationSetting);
            return notificationSetting != null ? Ok(response) : NotFound();
        }

        [HttpPut("setting")]
        public async Task<IActionResult> CreateOrUpdateSettingsAsync(
            [FromBody] EditNotificationSettingRequest request
        )
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var notificationSetting = await _notificationService.CreateOrUpdateSettingsAsync(
                userId,
                request
            );
            if (notificationSetting == null)
                return NotFound(new { error = "Notification not found." });

            var response = NotificationSettingResponse.MapToDto(notificationSetting);
            return notificationSetting != null ? Ok(response) : NotFound();
        }
    }
}
