using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IReviewUserService
{
    Task<UserReview?> GetReviewByTripIdAsync(string tripId);
    Task<UserReview?> GetUserReviewByIdAsync(string reviewId);
    Task<DriverReview?> GetDriverReviewByIdAsync(string reviewId);
    Task<List<UserReview>?> GetUserReviewsAsync(string userId);
    Task<List<DriverReview>?> GetDriverReviewsAsync(string userId);
    Task<UserReview?> CreateUserReviewAsync(CreateUserReviewRequest request, string userId);
    Task<DriverReview?> CreateDriverReviewAsync(CreateDriverReviewRequest request, string userId);
}
