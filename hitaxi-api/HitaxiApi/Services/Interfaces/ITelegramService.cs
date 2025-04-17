using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ITelegramService
{
    Task SendMessageAsync(string chatId, string message);
    Task GetUserChatIdsAsync();
}
