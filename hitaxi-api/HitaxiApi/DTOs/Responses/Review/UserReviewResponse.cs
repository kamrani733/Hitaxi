using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class UserReviewResponse
    {
        public string Id { get; set; } = string.Empty;
        public int Score { get; set; } = 5;
        public string Text { get; set; } = string.Empty;
        public Mood Mood { get; set; } = Mood.Happy;
        public string TripId { get; set; } = string.Empty;

        public static UserReviewResponse MapToDto(UserReview Review)
        {
            return new UserReviewResponse
            {
                Id = Review.Id,
                Score = Review.Score,
                Text = Review.Text ?? "",
                TripId = Review.TripId,
                Mood = Review.Mood,
            };
        }
    }
}
