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
    private readonly IUserRepository _userRepository;

    public TelegramService(
        IConfiguration configuration,
        ILogger<TelegramService> logger,
        IUserRepository userRepository
    )
    {
        _botToken =
            configuration["BotToken"]
            ?? throw new ArgumentNullException("BotToken", "BotToken configuration is missing.");
        _httpClient = new HttpClient();
        _logger = logger;
        _userRepository = userRepository;
    }

    // Get updates from Telegram to fetch chat IDs of users interacting with the bot
    public async Task GetUserChatIdsAsync()
    {
        var url = $"https://api.telegram.org/bot{_botToken}/getUpdates";
        var response = await _httpClient.GetStringAsync(url);
        _logger.LogInformation($"reponse chat ID: {response}");

        // Parse the JSON response to extract chat IDs
        var updates = JsonDocument.Parse(response).RootElement.GetProperty("result");

        foreach (var update in updates.EnumerateArray())
        {
            var chatId = update
                .GetProperty("message")
                .GetProperty("chat")
                .GetProperty("id")
                .GetInt64();
            var username = update
                .GetProperty("message")
                .GetProperty("chat")
                .GetProperty("username")
                .GetString();

            // Log the chat ID and username
            _logger.LogInformation($"Captured chat ID: {chatId}, Username: {username}");
            if (username == null)
                throw new Exception("The username is not available");

            // Update user repository with the chat ID
            var user = await _userRepository.GetUserByUsernameAsync(username);
            if (user != null)
            {
                user.ChatId = chatId.ToString();
                await _userRepository.EditUserProfile(user);
                _logger.LogInformation($"Updated chat ID for user {username}: {chatId}");
            }
            else
            {
                _logger.LogWarning($"User with username {username} not found in repository.");
            }
        }
    }

    // Send a message to a user based on their chat ID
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
