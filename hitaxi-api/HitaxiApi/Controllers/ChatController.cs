using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class ChatController : ControllerBase
    {
        private readonly IChatService _chatService;
        private readonly IHubContext<ChatHub> _chatHubContext;
        private readonly IUserService _userService;

        public ChatController(
            IChatService chatService,
            IHubContext<ChatHub> chatHubContext,
            IUserService userService
        )
        {
            _chatService = chatService ?? throw new ArgumentNullException(nameof(chatService));
            _chatHubContext =
                chatHubContext ?? throw new ArgumentNullException(nameof(chatHubContext));
            _userService = userService ?? throw new ArgumentNullException(nameof(userService));
        }

        [HttpPost("mark-as-read/{conversationId}")]
        public async Task<IActionResult> MarkAsRead(string conversationId)
        {
            // Get the current user id (e.g. from the token)
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            await _chatService.MarkMessagesAsRead(conversationId, userId);

            // Optionally broadcast via SignalR so the other party can update their UI
            await _chatHubContext
                .Clients.Group(conversationId)
                .SendAsync("MessageRead", conversationId, userId);

            return Ok(new { message = "Messages marked as read." });
        }

        [HttpGet("pending-conversations")]
        public async Task<IActionResult> GetPendingConversations()
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                // This method should return only conversations with a Pending status.
                var pendingConversations = await _chatService.GetPendingConversationsForUser(
                    userId
                );
                if (pendingConversations == null || !pendingConversations.Any())
                {
                    return Ok(new List<AllConversationsResponse>());
                }

                var response = pendingConversations
                    .Select(c => AllConversationsResponse.MapToDto(c))
                    .ToList();
                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        // 2. POST endpoint for customer service to accept a pending conversation.
        [HttpPost("accept-conversation/{conversationId}")]
        public async Task<IActionResult> AcceptConversation(string conversationId)
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);

                var conversations = await _chatService.GetConversationsByUserIdAsync(userId);
                var openConversation = conversations.FirstOrDefault(c =>
                    c.Status == ConversationStatus.Open
                );

                if (openConversation != null)
                {
                    // Reject if the user already has an open conversation
                    return BadRequest(new { error = "You already have an open conversation." });
                }
                var conversation = await _chatService.GetConversationByIdAsync(conversationId);
                if (conversation == null)
                    return NotFound(new { error = "Conversation not found." });

                if (conversation.Status != ConversationStatus.Pending)
                {
                    return BadRequest(new { error = "Conversation is not in a pending state." });
                }

                await _chatService.UpdateConversationAsync(conversationId); // Implement this method to update the entity

                // Notify both participants that the conversation is now active.
                // The clients can then open/join their WebSocket (SignalR) connections.
                await _chatHubContext
                    .Clients.User(conversation.Participant1Id)
                    .SendAsync("ConversationAccepted", new { conversationId, status = "Open" });
                await _chatHubContext
                    .Clients.User(conversation.Participant2Id)
                    .SendAsync("ConversationAccepted", new { conversationId, status = "Open" });

                return Ok(new { message = "Conversation accepted and is now open." });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("inbox")]
        public async Task<IActionResult> GetAllConversations(
            int pageNumber,
            int pageSize,
            ConversationCategory category,
            [FromQuery] string? userId = null
        )
        {
            try
            {
                if (userId == null)
                    userId = await _userService.GetUserIdFromTokenAsync(User);

                var conversations = await _chatService.GetAllConversations(
                    userId,
                    pageSize,
                    pageNumber,
                    category
                );

                if (conversations == null)
                {
                    return Ok(new List<ConversationHistoryPagedResponse>());
                }

                return Ok(conversations);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("inbox/all")]
        public async Task<IActionResult> GetAllUsersConversations(
            [FromQuery] int pageNumber,
            [FromQuery] int pageSize,
            [FromQuery] ConversationCategory? category,
            [FromQuery] string? userId = null,
            [FromQuery] string? searchTerm = null
        )
        {
            try
            {
                var conversations = await _chatService.GetAllUsersConversations(
                    userId,
                    pageSize,
                    pageNumber,
                    category,
                    searchTerm
                );

                if (conversations == null)
                {
                    return Ok(new List<ConversationHistoryPagedResponse>());
                }

                return Ok(conversations);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("conversations")]
        public async Task<IActionResult> GetConversations()
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                var conversations = await _chatService.GetConversationsByUserIdAsync(userId);

                if (conversations == null || !conversations.Any())
                {
                    return Ok(new List<AllConversationsResponse>());
                }

                var response = conversations.Select(AllConversationsResponse.MapToDto).ToList();
                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("customer-service")]
        public async Task<IActionResult> GetCustomerServiceCSConversations()
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                var conversations = await _chatService.GetCustomerConversationByUsersAsync(userId);

                if (conversations == null || !conversations.Any())
                {
                    return Ok(new List<AllConversationsResponse>());
                }

                var response = conversations.Select(AllConversationsResponse.MapToDto).ToList();
                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("active/trip")]
        public async Task<IActionResult> GetActiveTripConversations()
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                var conversations = await _chatService.GetActiveTripConversationsByUserIdAsync(
                    userId
                );

                if (conversations == null || !conversations.Any())
                {
                    return Ok(new List<AllConversationsResponse>());
                }

                var response = conversations.Select(AllConversationsResponse.MapToDto).ToList();
                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpPost("send-message")]
        public async Task<IActionResult> SendMessage([FromBody] SendMessageRequest request)
        {
            // Get the conversation and check if it is open
            var conversation = await _chatService.GetConversationByIdAsync(request.ConversationId);
            if (conversation == null || conversation.Status != ConversationStatus.Open)
            {
                return BadRequest(
                    new { error = "Conversation is closed. You cannot send a message." }
                );
            }

            try
            {
                await _chatService.SendMessage(request);
                await _chatHubContext
                    .Clients.Group(request.ConversationId)
                    .SendAsync("ReceiveMessage", request.SenderId, request.Text);
                return Ok(new { message = "Message sent successfully" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("conversations/{id}")]
        public async Task<IActionResult> GetMessages(string id)
        {
            try
            {
                var conversation = await _chatService.GetConversationByIdAsync(id);
                if (conversation == null)
                {
                    return NotFound(
                        new
                        {
                            error = "Conversation not found or user is not part of this conversation.",
                        }
                    );
                }

                var response = ConversationResponse.MapToDto(conversation);
                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpPost("start-trip-conversation")]
        public async Task<IActionResult> StartTripConversation(
            [FromBody] SendMessageRequest request
        )
        {
            // Get the current user id from the token
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            var conversations =
                await _chatService.GetConversationsByUserIdAsync(userId)
                ?? new List<Conversation>();

            var openConversation = conversations.FirstOrDefault(c =>
                c.Status == ConversationStatus.Open
            );

            if (openConversation != null)
            {
                // If the open conversation is less than or equal to 1 hour old, reject the request.
                if (DateTime.UtcNow - openConversation.CreatedAt <= TimeSpan.FromHours(1))
                {
                    return BadRequest(new { error = "You already have an open conversation." });
                }
            }

            try
            {
                // Start a new conversation (this method already handles closing any previous ones)
                var conversationId = await _chatService.StartConversation(request);
                return Ok(new { conversationId });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpPost("start-conversation")]
        public async Task<IActionResult> StartConversation([FromBody] SendMessageRequest request)
        {
            // Get the current user id from the token
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            await _chatService.CloseOldConversationsAsync(userId);

            var conversations = await _chatService.GetConversationsByUserIdAsync(userId);
            var openConversation = conversations.FirstOrDefault(c =>
                c.Status == ConversationStatus.Open
            );

            if (openConversation != null)
            {
                // Reject if the user already has an open conversation
                return BadRequest(new { error = "You already have an open conversation." });
            }

            try
            {
                // Create the conversation in pending state only.
                var conversationId = await _chatService.StartCustomerServiceConversation(request);
                // Do NOT start the WebSocket here; we simply return the conversationId.
                return Ok(new { conversationId });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpPost("close-conversation/{conversationId}")]
        public async Task<IActionResult> CloseConversation(string conversationId)
        {
            try
            {
                var conversation = await _chatService.GetConversationByIdAsync(conversationId);
                if (conversation == null)
                    return NotFound(new { error = "Conversation not found." });

                await _chatService.CloseConversationAsync(conversationId);
                await _chatHubContext
                    .Clients.Group(conversationId)
                    .SendAsync("ConversationClosed", conversationId);

                return Ok(new { message = "Conversation closed successfully." });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpDelete("{conversationId}")]
        public async Task<IActionResult> DeleteConversation(string conversationId)
        {
            try
            {
                await _chatService.DeleteConversationAsync(conversationId);
                return Ok(new { message = "Conversation deleted successfully." });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }
    }
}
