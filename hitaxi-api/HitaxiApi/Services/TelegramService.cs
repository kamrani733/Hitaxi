using System.Net.Http;
using System.Text;
using System.Text.Json; // Add this namespace for JsonDocument
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Validators;

public class TelegramService : ITelegramService
{
    private readonly string _botToken;
    private readonly HttpClient _httpClient;
    private readonly ILogger<TelegramService> _logger;

    public TelegramService(IConfiguration configuration, ILogger<TelegramService> logger)
    {
        _botToken =
            configuration["BotToken"]
            ?? throw new ArgumentNullException("BotToken", "BotToken configuration is missing.");
        _httpClient = new HttpClient();
        _logger = logger;
    }

    public async Task SendMessageAsync(string chatId, string message)
    {
        var url = $"https://api.telegram.org/bot{_botToken}/sendMessage";
        var payload = new { chat_id = chatId, text = message };
        var json = System.Text.Json.JsonSerializer.Serialize(payload);
        _logger.LogInformation("Payload: " + json);

        var content = new StringContent(json, Encoding.UTF8, "application/json");
        var requestMessage = new HttpRequestMessage(HttpMethod.Post, url) { Content = content };
        requestMessage.Headers.Add("Accept", "application/json");

        var response = await _httpClient.SendAsync(requestMessage);
        if (!response.IsSuccessStatusCode)
        {
            var responseContent = await response.Content.ReadAsStringAsync();
            _logger.LogError($"Error Response: {responseContent}");
            throw new Exception(
                $"Error sending message: {response.StatusCode}, Response: {responseContent}"
            );
        }

        _logger.LogInformation("Message sent successfully.");
    }
}
