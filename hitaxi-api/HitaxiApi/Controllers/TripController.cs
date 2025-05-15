using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class TripController : ControllerBase
    {
        private readonly ITripService _tripService;
        private readonly IPromoService _promoService;
        private readonly IUserService _userService;

        public TripController(
            IUserService userService,
            ITripService tripService,
            IPromoService promoService,
            ICarService carService
        )
        {
            _userService = userService;
            _tripService = tripService;
            _promoService = promoService;
        }

        // Get a trip by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetTripById(string id)
        {
            var trip = await _tripService.GetTripByIdAsync(id);
            return Ok(trip);
        }

        [HttpGet("detail/{tripId}")]
        public async Task<IActionResult> GetTripDetail(string tripId)
        {
            var trip = await _tripService.GetTripDetailsByIdAsync(tripId); // Call repository
            return Ok(trip);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("trips")]
        public async Task<IActionResult> GetAllTrips(
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] DateTime? startDate = null,
            [FromQuery] DateTime? endDate = null,
            [FromQuery] int? status = null,
            [FromQuery] int? rate = null,
            [FromQuery] int? TripType = null,
            [FromQuery] string? userId = null
        )
        {
            var (trips, totaltrips) = await _tripService.GetAllTripsWithCount(
                pageNumber,
                pageSize,
                startDate,
                endDate,
                status,
                rate,
                TripType,
                userId
            ); // Call repository

            var result = new
            {
                totaltrips,
                trips = trips ?? new List<TripResponse>(), // Ensure it's never null
            };
            return Ok(result);
        }

        // Get all trips for a user
        [HttpGet("trips/{userId}")]
        public async Task<IActionResult> GetUserTrips(
            string userId,
            int pageNumber = 1,
            int pageSize = 10
        )
        {
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var trips = await _tripService.GetUserTrips(userId, pageNumber, pageSize);
            if (trips == null || !trips.Any())
                return Ok(new { Message = "User has not any trip." });

            return Ok(trips);
        }

        [HttpGet("history/{userId}")]
        public async Task<IActionResult> GetTripHistory(
            string userId,
            int pageNumber = 1,
            int pageSize = 10,
            int? status = null
        )
        {
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            // Get all trip responses (including promos) for the user
            var response = await _tripService.GetUserTripHistory(
                userId,
                pageNumber,
                pageSize,
                status
            );

            // If no trips are found, return an empty list
            if (response == null)
                return Ok(new List<TripHistoryPagedResponse>());

            return Ok(response);
        }

        [HttpGet("trip-quests")]
        public async Task<IActionResult> GetDriverTripQuests()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);

            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            // Get all trip responses (including promos) for the user
            var trips = await _tripService.GetDriverTripQuestsAsync(userId);
            var response = trips.ToList();

            // If no trips are found, return an empty list
            if (trips == null || !trips.Any())
                return Ok(new List<TripQuestResponse>());

            return Ok(response);
        }

        [Authorize(Roles = "Driver")]
        [HttpPost("trip-quests/{tripId}")]
        public async Task<IActionResult> AcceptTripQuest(string tripId)
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);

            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            // Get all trip responses (including promos) for the user
            var trip = await _tripService.AcceptTripQuest(tripId, userId);
            if (trip == null)
                return BadRequest(new { Message = "Failed to accept trip quest." });

            var response = TripResponse.MapToDto(trip);

            return Ok(response);
        }

        // Create a new trip
        [HttpPost]
        public async Task<IActionResult> CreateTrip([FromBody] CreateTripRequest request)
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var createdTrip = await _tripService.CreateTripAsync(request, userId);
            if (createdTrip == null)
                return BadRequest(new { Message = "You already have an active trip." });

            var response = TripResponse.MapToDto(createdTrip);
            return CreatedAtAction(nameof(GetTripById), new { id = createdTrip.Id }, response);
        }

        // Update an existing trip
        [HttpPut("{tripId}")]
        public async Task<IActionResult> UpdateTrip(
            string tripId,
            [FromBody] EditTripRequest request
        )
        {
            var updatedTrip = await _tripService.UpdateTripAsync(request, tripId);
            if (updatedTrip == null)
                return BadRequest(new { Message = "Failed to Update Trip." });

            var response = TripResponse.MapToDto(updatedTrip);
            return Ok(response);
        }

        // Delete a trip
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrip(string id)
        {
            var existingTrip = await _tripService.GetTripByIdAsync(id);
            if (existingTrip == null)
                return NotFound(new { Message = "Trip not found" });

            await _tripService.DeleteTripAsync(id);
            return Ok(new { Message = "Trip deleted successfully." });
        }

        [HttpPost("add-promo")]
        public async Task<IActionResult> AddPromoToTrip([FromBody] AddPromoToTripRequest request)
        {
            var result = await _tripService.AddPromoToTripAsync(request);
            if (result == null)
                return BadRequest(new { Message = "Failed to associate promo with trip." });

            return Ok(new { Message = "Promo successfully associated with trip." });
        }

        [HttpPost("cancel/{tripId}")]
        public async Task<IActionResult> CancelTrip(
            string tripId,
            [FromBody] CancelTripRequest request
        )
        {
            var cancelResponse = await _tripService.CancelTrip(request, tripId);
            if (cancelResponse == null)
                return BadRequest(new { Message = "Failed to Cancel Trip." });

            var response = CancelReasonResponse.MapToDto(cancelResponse);
            return Ok(response);
        }
    }
}
