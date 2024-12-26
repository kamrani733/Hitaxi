using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/invite-friend")] // Updated route to match the new domain
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class InviteFriendController : ControllerBase
    {
        private readonly IInviteFriendService _inviteFriendService;
        private readonly IUserService _userService;

        public InviteFriendController(
            IInviteFriendService inviteFriendService,
            IUserService userService
        )
        {
            _inviteFriendService =
                inviteFriendService ?? throw new ArgumentNullException(nameof(inviteFriendService));
            _userService = userService ?? throw new ArgumentNullException(nameof(userService));
        }

        [HttpPost]
        public async Task<IActionResult> SendInvitation(
            [FromBody] CreateInvitationRequest request
        )
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            var invitations = await _inviteFriendService.SendInvitation(userId, request);
            if (invitations == null)
                return NotFound(new { error = "Notification not found." });

            var response = InvitationResponse.MapToDto(invitations);

            return Ok(response);
        }

        [HttpPut("{invitationId}")]
        public async Task<IActionResult> UpdateInvitation(
            [FromBody] UpdateInvitationRequest request,
            string invitationId
        )
        {
            var invitation = await _inviteFriendService.UpdateInvitation(
                invitationId,
                request
            );

            if (invitation == null)
                return NotFound(new { error = "invitation not found." });

            var response = InvitationResponse.MapToDto(invitation);
            return response != null ? Ok(response) : NotFound();
        }

        [HttpGet]
        public async Task<IActionResult> GetAllInvitations()
        {
            // Retrieve the userId from the authenticated user
            var userId = await _userService.GetUserIdFromTokenAsync(User);

            // Get the list of notifications for the user
            var invitations = await _inviteFriendService.GetAllInvitations(userId);

            // If no notifications found, return an empty list or handle the case accordingly
            if (invitations == null || invitations.Count == 0)
            {
                // Return a custom message if no notifications are available
                return NotFound(new { Message = "No invitations available for this user." });
            }

            // Map the list of notifications to a list of ConversationResponse DTOs
            var response = invitations
                .Select(invitation => InvitationResponse.MapToDto(invitation)) // Use MapToDto to map each Notification
                .ToList();
 

            // Return the mapped response
            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetInvitationById(string id)
        {
            var invitation = await _inviteFriendService.GetInvitationById(id);
            if (invitation == null)
                return NotFound(new { error = "Invitation not found." });

            var response = InvitationResponse.MapToDto(invitation);
            return invitation != null ? Ok(response) : NotFound();
        }

    
    }
}
