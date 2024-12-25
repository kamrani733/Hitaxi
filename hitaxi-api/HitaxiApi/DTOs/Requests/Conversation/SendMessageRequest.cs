namespace HitaxiApi.DTOs.Requests
{
    public class SendMessageRequest
    {
        public string SenderId { get; set; } = string.Empty;
        public string ReceiverId { get; set; } = string.Empty;
        public string Text { get; set; } = string.Empty;
        public string ConversationId { get; set; } = string.Empty;
    }
}
