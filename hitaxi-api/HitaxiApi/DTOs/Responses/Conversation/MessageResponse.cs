using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class MessageResponse
    {
        public required string SenderId { get; set; }
        public required string MessageContent { get; set; }
        public DateTime SentAt { get; set; }
        public bool IsRead { get; set; }

        public static MessageResponse MapToDto(Message message)
        {
            return new MessageResponse
            {
                SenderId = message.SenderId,
                MessageContent = message.MessageContent,
                SentAt = message.SentAt,
                IsRead = message.IsRead,
            };
        }
    }
}
