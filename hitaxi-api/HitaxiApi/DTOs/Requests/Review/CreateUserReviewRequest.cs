using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class CreateUserReviewRequest
    {
        public required int Score { get; set; } = 5;
        public string? Text { get; set; }
        public required string TripId { get; set; }
        public Mood Mood { get; set; } = Mood.Happy;

    }
   
}
