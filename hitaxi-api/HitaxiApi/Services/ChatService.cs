using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class ChatService : IChatService
{
    private readonly IChatRepository _repository;

    public ChatService(IChatRepository repository)
    {
        _repository = repository;
    }

    public async Task SendMessage(SendMessageRequest request)
    {
        await _repository.AddMessage(request);
    }

    public async Task<CustomerServiceConversation?> GetConversationById(string id)
    {
        return await _repository.GetConversationById(id);
    }
}
