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
    public class CarController : ControllerBase
    {
        private readonly ICarService _carService;

        public CarController(
            ICarService carService
        )
        {
            _carService =
                carService ?? throw new ArgumentNullException(nameof(carService));
        }

        [HttpPost("cars")]
        public async Task<IActionResult> GetPrice(
            [FromBody] CarPriceRequest request
        )
        {
            var price = await _carService.CheckCarPrices(request);
            if (price == null)
            {
                // Return a custom message if no notifications are available
                return BadRequest(new { Message = "price did not calculated." });
            }

            return Ok( price);
        }

        [HttpPost]
        public async Task<IActionResult> CreateCar(
            [FromBody] AddCarRequest request
        )
        {
            var car = await _carService.AddCarToTripAsync(request);
            if (car == null)
            {
                // Return a custom message if no notifications are available
                return BadRequest(new { Message = "Car did not created." });
            }
            var response = CarResponse.MapToDto(car);

            return Ok(response);
        }

        [HttpGet("trip/{trip_id}")]
        public async Task<IActionResult> GetCarByTripIdAsync(string tripId)
        {
  
            // Get the list of notifications for the user
            var car = await _carService.GetCarByTripIdAsync(tripId);

            // If no notifications found, return an empty list or handle the case accordingly
            if (car == null)
            {
                // Return a custom message if no notifications are available
                return NotFound(new { Message = "No Car available for this trip." });
            }

            var response = CarResponse.MapToDto(car);

            // Return the mapped response
            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetCarByIdAsync(string id)
        {
            var car = await _carService.GetCarByIdAsync(id);
            if (car == null)
                return NotFound(new { error = "Car not found." });

            var response = CarResponse.MapToDto(car);
            return car != null ? Ok(response) : NotFound();
        }

       
    }
}
