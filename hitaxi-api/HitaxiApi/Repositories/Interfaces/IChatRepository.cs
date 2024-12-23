// IChatRepository.cs
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IChatRepository
{
    Task AddMessage(SendMessageRequest request);
    Task<CustomerServiceConversation?> GetConversationById(string id);
}
