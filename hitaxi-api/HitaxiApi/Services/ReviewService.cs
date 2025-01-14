using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Services
{
    public class ReviewService : IReviewService
    {
        private readonly IReviewRepository _reviewRepository;

        public ReviewService(IReviewRepository reviewRepository)
        {
            _reviewRepository = reviewRepository;
        }

       
        public async Task<UserReview?> GetUserReviewByIdAsync(string reviewId)
        {
            return  await _reviewRepository.GetUserReviewByIdAsync(reviewId);;
        }

        public async Task<DriverReview?> GetDriverReviewByIdAsync(string reviewId)
        {
            return  await _reviewRepository.GetDriverReviewByIdAsync(reviewId);;
        }

        public async Task<List<UserReview>?> GetUserReviewsAsync(string userId)
        {
            return  await _reviewRepository.GetUserReviewsAsync(userId);;
        }

        public async Task<List<DriverReview>?> GetDriverReviewsAsync(string userId)
        {
            return  await _reviewRepository.GetDriverReviewsAsync(userId);;
        }

        public async Task<UserReview?> CreateUserReviewAsync(CreateUserReviewRequest request, string userId)
        {
            var review = new UserReview
            {
                Score = request.Score,
                Text = request.Text,
                TripId = request.TripId,
                Mood = request.Mood,
                CreatedAt = DateTime.UtcNow,
            };
           
            return  await _reviewRepository.CreateUserReviewAsync(review);;
        }

        public async Task<DriverReview?> CreateDriverReviewAsync(CreateDriverReviewRequest request, string userId)
        {
            var review = new DriverReview
            {
                Score = request.Score,
                Text = request.Text,
                TripId = request.TripId,
                CreatedAt = DateTime.UtcNow,
            };
           
            return  await _reviewRepository.CreateDriverReviewAsync(review);;        }
    }
}
