using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class DriverReviewResponse
    {
        public string Id { get; set; } = string.Empty;
        public int Score { get; set; } = 5;
        public string Text { get; set; } = string.Empty;
        public string TripId { get; set; } = string.Empty;

        public static DriverReviewResponse MapToDto(DriverReview Review)
        {
            return new DriverReviewResponse
            {
                Id = Review.Id,
                Score = Review.Score,
                Text = Review.Text ?? "",
                TripId = Review.TripId,
            };
        }
    }
}
