using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Validators;

namespace HitaxiApi.Services
{
    public class ReviewUserService : IReviewUserService
    {
        private readonly IReviewRepository _reviewRepository;
        private readonly ReviewValidator _reviewValidator;

        public ReviewUserService(
            IReviewRepository reviewRepository,
            ReviewValidator reviewValidator
        )
        {
            _reviewRepository = reviewRepository;
            _reviewValidator =
                reviewValidator ?? throw new ArgumentNullException(nameof(reviewValidator));
        }

        public async Task<UserReview?> GetUserReviewByIdAsync(string reviewId)
        {
            return await _reviewRepository.GetUserReviewByIdAsync(reviewId);
            ;
        }

        public async Task<DriverReview?> GetDriverReviewByIdAsync(string reviewId)
        {
            return await _reviewRepository.GetDriverReviewByIdAsync(reviewId);
            ;
        }

        public async Task<List<UserReview>?> GetUserReviewsAsync(string userId)
        {
            return await _reviewRepository.GetUserReviewsAsync(userId);
            ;
        }

        public async Task<List<DriverReview>?> GetDriverReviewsAsync(string userId)
        {
            return await _reviewRepository.GetDriverReviewsAsync(userId);
            ;
        }

        public async Task<UserReview?> CreateUserReviewAsync(
            CreateUserReviewRequest request,
            string userId
        )
        {
            // Check if a review already exists for this trip
            var existingReview = await _reviewRepository.GetReviewByTripIdAsync(request.TripId);
            if (existingReview != null)
            {
                return null; // Indicate that a review already exists
            }
            var validationResult = _reviewValidator.ValidateCreateUserReviewRequest(request);
            if (!validationResult.IsValid)
            {
                throw new ArgumentException("Invalid Review request.");
            }
            // Validate the request
            if (request == null)
            {
                throw new ArgumentNullException(nameof(request), "Request cannot be null.");
            }

            if (string.IsNullOrEmpty(request.TripId))
            {
                throw new ArgumentException("TripId is required.");
            }

            if (request.Score < 0 || request.Score > 5) // Assuming score is between 0 and 5
            {
                throw new ArgumentException("Score must be between 0 and 5.");
            }

            var review = new UserReview
            {
                Score = request.Score,
                Text = request.Text,
                TripId = request.TripId,
                Mood = request.Mood,
                CreatedAt = DateTime.UtcNow,
            };

            return await _reviewRepository.CreateUserReviewAsync(review);
        }

        public async Task<DriverReview?> CreateDriverReviewAsync(
            CreateDriverReviewRequest request,
            string userId
        )
        {
            var validationResult = _reviewValidator.ValidateCreateDriverReviewRequest(request);
            if (!validationResult.IsValid)
            {
                throw new ArgumentException("Invalid Review request.");
            }
            var review = new DriverReview
            {
                Score = request.Score,
                Text = request.Text,
                TripId = request.TripId,
                CreatedAt = DateTime.UtcNow,
            };

            return await _reviewRepository.CreateDriverReviewAsync(review);
        }

        public Task<UserReview?> GetReviewByTripIdAsync(string tripId)
        {
            return _reviewRepository.GetReviewByTripIdAsync(tripId);
        }
    }
}
