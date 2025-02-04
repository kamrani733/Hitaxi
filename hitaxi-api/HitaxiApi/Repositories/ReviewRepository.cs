using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class ReviewRepository : IReviewRepository
    {
        private readonly ApplicationDbContext _context;

        public ReviewRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // Method to create a user review in the database
        public async Task<UserReview?> CreateUserReviewAsync(UserReview review)
        {
            try
            {
                if (_context.UserReviews == null ||  _context.DriverProfiles == null)
                {
                    throw new Exception("UserReviews DbSet is null");
                }

                // Step 1: Add the new review to the database
                await _context.UserReviews.AddAsync(review);
                await _context.SaveChangesAsync();

                // Step 2: Fetch the driver for the trip
                if (_context.Trips == null)
                {
                    throw new Exception("Trips DbSet is null");
                }

                var trip = await _context.Trips
                    .FirstOrDefaultAsync(t => t.Id == review.TripId);
                
                if (trip == null)
                {
                    throw new Exception("Trip not found.");
                }

                var driverId = trip.DriverId; // Assuming that the Trip model has a DriverId property

                if (driverId == null)
                {
                    throw new Exception("Driver not assigned to the trip.");
                }

                // Step 3: Fetch all reviews for this driver
                var reviews = await _context.UserReviews
                    .Where(r => r.Trip.DriverId == driverId)
                    .ToListAsync();

                // Step 4: Calculate the average rating
                double averageRating = reviews.Average(r => r.Score);

                // Step 5: Update the driver's profile rating
                var driverProfile = await _context.DriverProfiles
                    .FirstOrDefaultAsync(dp => dp.UserId == driverId);
                
                if (driverProfile != null)
                {
                    driverProfile.Rating = averageRating;
                    driverProfile.UpdatedAt = DateTime.UtcNow;
                    await _context.SaveChangesAsync();
                }
                else
                {
                    throw new Exception("DriverProfile not found for the given driver.");
                }

                return review; // Return the created review
            }
            catch (Exception ex)
            {
                // Log the inner exception for more details
                throw new Exception(
                    "Error while saving user review: " + ex.InnerException?.Message ?? ex.Message
                );
            }
        }


        // Method to create a driver review in the database
        public async Task<DriverReview?> CreateDriverReviewAsync(DriverReview review)
        {
            try
            {
                if (review == null || string.IsNullOrEmpty(review.TripId))
                {
                    throw new ArgumentException("Invalid review data provided.");
                }

                if (_context.DriverReviews == null)
                {
                    throw new Exception("DriverReviews DbSet is null");
                }
                await _context.DriverReviews.AddAsync(review);
                await _context.SaveChangesAsync();
                return review; // Return the created driver review
            }
            catch (Exception ex)
            {
                // Handle exception if needed
                throw new Exception("Error while saving driver review: " + ex.Message);
            }
        }

        // Get a user review by its ID
        public async Task<UserReview?> GetUserReviewByIdAsync(string reviewId)
        {
            try
            {
                if (_context.UserReviews == null)
                {
                    throw new Exception("UserReviews DbSet is null");
                }
                return await _context.UserReviews.FirstOrDefaultAsync(r => r.Id == reviewId);
            }
            catch (Exception ex)
            {
                // Handle exception if needed
                throw new Exception("Error while fetching user review: " + ex.Message);
            }
        }

        // Get all user reviews for a specific user
        public async Task<List<UserReview>?> GetUserReviewsAsync(string userId)
        {
            try
            {
                // Ensure DriverReviews and Trips tables are not null
                if (_context.UserReviews == null || _context.Trips == null)
                {
                    throw new Exception("DriverReviews DbSet or Trips DbSet is null");
                }

                // Fetch all the TripIds associated with the user
                var tripIds = await _context
                    .Trips.Where(t => t.UserId == userId)
                    .Select(t => t.Id)
                    .ToListAsync();

                // If no trips are found for the user, return null or an empty list
                if (tripIds == null || !tripIds.Any())
                {
                    return null;
                }

                // Fetch the DriverReviews for the obtained TripIds
                var reviews = await _context
                    .UserReviews.Where(r => tripIds.Contains(r.TripId))
                    .ToListAsync();

                return reviews;
            }
            catch (Exception ex)
            {
                // Handle exception and log it if needed
                throw new Exception("Error while fetching driver reviews: " + ex.Message);
            }
        }

        // Get a driver review by its ID
        public async Task<DriverReview?> GetDriverReviewByIdAsync(string reviewId)
        {
            if (_context.DriverReviews == null)
            {
                throw new Exception("DriverReviews DbSet is null");
            }
            try
            {
                return await _context.DriverReviews.FirstOrDefaultAsync(r => r.Id == reviewId);
            }
            catch (Exception ex)
            {
                // Handle exception if needed
                throw new Exception("Error while fetching user review: " + ex.Message);
            }
        }

        // Get all driver reviews for a specific driver (userId in this case)
        public async Task<List<DriverReview>?> GetDriverReviewsAsync(string userId)
        {
            try
            {
                // Ensure DriverReviews and Trips tables are not null
                if (_context.DriverReviews == null || _context.Trips == null)
                {
                    throw new Exception("DriverReviews DbSet or Trips DbSet is null");
                }

                // Fetch all the TripIds associated with the user
                var tripIds = await _context
                    .Trips.Where(t => t.UserId == userId)
                    .Select(t => t.Id)
                    .ToListAsync();

                // If no trips are found for the user, return null or an empty list
                if (tripIds == null || !tripIds.Any())
                {
                    return null;
                }

                // Fetch the DriverReviews for the obtained TripIds
                var reviews = await _context
                    .DriverReviews.Where(r => tripIds.Contains(r.TripId))
                    .ToListAsync();

                return reviews;
            }
            catch (Exception ex)
            {
                // Handle exception and log it if needed
                throw new Exception("Error while fetching driver reviews: " + ex.Message);
            }
        }

        public async Task<UserReview?> GetReviewByTripIdAsync(string tripId)
        {
            try
            {
                if (_context.UserReviews == null)
                {
                    throw new Exception("UserReviews DbSet is null");
                }

                var review = await _context.UserReviews.FirstOrDefaultAsync(r =>
                    r.TripId == tripId
                );
                if (review == null)
                {
                    return null;
                }
                return review;
            }
            catch (Exception ex)
            {
                throw new Exception("Error while fetching review by TripId: " + ex.Message);
            }
        }
    }
}
