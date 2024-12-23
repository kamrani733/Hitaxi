// IchatService.css
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IChatService
{
    Task SendMessage(SendMessageRequest request);
    Task<CustomerServiceConversation?> GetConversationById(string id);
}
