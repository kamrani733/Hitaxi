using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]

    public class TripController : ControllerBase
    {
        private readonly ITripService _tripService;
        private readonly IPromoService _promoService;
        private readonly ICarService _carService;
        private readonly IUserService _userService;

        public TripController(IUserService userService, ITripService tripService, IPromoService promoService, ICarService carService)
        {
            _userService = userService;
            _carService = carService;
            _tripService = tripService;
            _promoService = promoService;
        }

        // Get a trip by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetTripById(string id)
        {
            var trip = await _tripService.GetTripByIdAsync(id);
            if (trip == null)
                return NotFound(new { Message = "Trip not found" });

            return Ok(trip);
        }

        // Get all trips for a user
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetUserTrips(string userId)
        {
            var trips = await _tripService.GetUserTripsAsync(userId);
            return Ok(trips);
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
                return BadRequest(new { Message = "Failed to create Trip." });

            var response = TripResponse.MapToDto(createdTrip);   
            return CreatedAtAction(nameof(GetTripById), new { id = createdTrip.Id }, response);
        }

        // Update an existing trip
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTrip(string id, [FromBody] Trip trip)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingTrip = await _tripService.GetTripByIdAsync(id);
            if (existingTrip == null)
                return NotFound(new { Message = "Trip not found" });

            trip.Id = id;
            var updatedTrip = await _tripService.UpdateTripAsync(trip);
            return Ok(updatedTrip);
        }

        // Delete a trip
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrip(string id)
        {
            var existingTrip = await _tripService.GetTripByIdAsync(id);
            if (existingTrip == null)
                return NotFound(new { Message = "Trip not found" });

            await _tripService.DeleteTripAsync(id);
            return NoContent();
        }

        // Add a promo to a trip
        [HttpPost("{tripId}/promo/{promoId}")]
        public async Task<IActionResult> AddPromoToTrip(string tripId, string promoId)
        {
            
            return Ok();
        }

        // Remove a promo from a trip
        [HttpDelete("{tripId}/promo/{promoId}")]
        public async Task<IActionResult> RemovePromoFromTrip(string tripId, string promoId)
        {
            
            return Ok();
        }
    }
}
