using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IReviewRepository
{
    Task<UserReview?> GetUserReviewByIdAsync(string reviewId);
    Task<DriverReview?> GetDriverReviewByIdAsync(string reviewId);
    Task<List<UserReview>?> GetUserReviewsAsync(string userId);
    Task<List<DriverReview>?> GetDriverReviewsAsync(string userId);
    Task<UserReview?> CreateUserReviewAsync(UserReview review);
    Task<DriverReview?> CreateDriverReviewAsync(DriverReview review);
    Task<UserReview?> GetReviewByTripIdAsync(string tripId);

  }

