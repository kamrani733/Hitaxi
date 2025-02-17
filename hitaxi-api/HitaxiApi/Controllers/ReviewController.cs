using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class ReviewController : ControllerBase
    {
        private readonly IReviewUserService _reviewService;
        private readonly IUserService _userService;

        // Constructor - injecting services
        public ReviewController(IReviewUserService reviewService, IUserService userService)
        {
            _reviewService = reviewService;
            _userService = userService;
        }

        // Get a review by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserReviewById(string id)
        {
            var review = await _reviewService.GetUserReviewByIdAsync(id);
            if (review == null)
                return NotFound(new { Message = "Review not found." });
            var response = UserReviewResponse.MapToDto(review);

            return Ok(response);
        }

        [HttpGet("trip/{id}")]
        public async Task<IActionResult> GetReviewByTripId(string id)
        {
            var review = await _reviewService.GetReviewByTripIdAsync(id);
            if (review == null)
                return NotFound(new { Message = "Review not found." });
            var response = UserReviewResponse.MapToDto(review);

            return Ok(response);
        }

        [HttpGet("/driver/{id}")]
        public async Task<IActionResult> GetDriverReviewById(string id)
        {
            var review = await _reviewService.GetDriverReviewByIdAsync(id);
            if (review == null)
                return NotFound(new { Message = "Review not found." });
            var response = DriverReviewResponse.MapToDto(review);

            return Ok(response);
        }

        // Get all reviews for a specific user
        [HttpGet]
        public async Task<IActionResult> GetUserReviews()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var reviews = await _reviewService.GetUserReviewsAsync(userId);
            if (reviews == null || !reviews.Any())
                return Ok(new List<UserReview>()); // Return an empty list if no reviews found.

            var response = reviews.Select(UserReviewResponse.MapToDto).ToList();
            return Ok(response);
        }

        // Create a user review
        [HttpPost]
        public async Task<IActionResult> CreateUserReview(
            [FromBody] CreateUserReviewRequest request
        )
        {
            try
            {
                var userId = await _userService.GetUserIdFromTokenAsync(User);
                if (string.IsNullOrEmpty(userId))
                    return Unauthorized(new { Message = "User not authenticated." });

                var result = await _reviewService.CreateUserReviewAsync(request, userId);

                if (result == null)
                {
                    return BadRequest(new { Message = "A review already exists for this trip." });
                }

                var response = UserReviewResponse.MapToDto(result);
                return CreatedAtAction(nameof(GetUserReviewById), new { id = result.Id }, response);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(
                    500,
                    new
                    {
                        Message = "An error occurred while creating the review.",
                        Details = ex.Message,
                    }
                );
            }
        }

        // Create a driver review
        [HttpPost("driver")]
        public async Task<IActionResult> CreateDriverReview(
            [FromBody] CreateDriverReviewRequest request
        )
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var result = await _reviewService.CreateDriverReviewAsync(request, userId);
            if (result == null)
                return BadRequest(new { Message = "Failed to create driver review." });
            var response = DriverReviewResponse.MapToDto(result);

            return CreatedAtAction(nameof(GetDriverReviewById), new { id = result.Id }, response);
        }

        // Get all driver reviews for a user
        [HttpGet("driver")]
        public async Task<IActionResult> GetDriverReviews()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var reviews = await _reviewService.GetDriverReviewsAsync(userId);
            if (reviews == null || !reviews.Any())
                return Ok(new List<DriverReview>()); // Return an empty list if no driver reviews found.
            var response = reviews.Select(DriverReviewResponse.MapToDto).ToList();
            return Ok(response);
        }
    }
}
