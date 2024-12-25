using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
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

        [HttpGet("conversations")]
        public async Task<IActionResult> GetConversations()
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                var conversations = await _chatService.GetConversationsByUserIdAsync(userId);

                if (conversations == null || !conversations.Any())
                {
                    return NotFound(new { error = "No conversations found for the user." });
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

        [HttpPost("start-conversation")]
        public async Task<IActionResult> StartConversation([FromBody] SendMessageRequest request)
        {
            try
            {
                var conversationId = await _chatService.StartConversation(request);
                await _chatService.NotifyUsersChatStarted(request); // Moved to service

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

        [HttpDelete("delete-conversation/{conversationId}")]
        [Authorize(Roles = "Admin")]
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
