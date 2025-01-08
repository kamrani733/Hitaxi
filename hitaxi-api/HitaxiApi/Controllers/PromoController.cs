using HitaxiApi.Models;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]

    public class PromoController : ControllerBase
    {
        private readonly IPromoService _promoService;
        private readonly IUserService _userService;


        public PromoController(IPromoService promoService, IUserService userService)
        {
            _promoService = promoService;
            _userService = userService;

        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPromoById(string id) =>
            Ok(await _promoService.GetPromoByIdAsync(id));

        [HttpGet]
        public async Task<IActionResult> GetUserPromos()
        {
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var result = await _promoService.GetUserPromosAsync(userId);
            // Filter out null promos before mapping
                // Return an empty list if no promos are found
            if (result == null || !result.Any())
                return Ok(new List<PromoResponse>());


            var response = result.Select(PromoResponse.MapToDto).ToList();
            return Ok(response);

        }

        [HttpPost]
        public async Task<IActionResult> CreatePromo([FromBody] PromoRequest request)
        {
            
            var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            var result = await _promoService.CreatePromoAsync(request, userId);
            if (result == null)
                return BadRequest(new { Message = "Failed to create Promo." });

            var response = PromoResponse.MapToDto(result);
            return CreatedAtAction(nameof(CreatePromo), new { userId }, response);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePromo([FromBody] PromoRequest request, string id)
        {
           var result = await _promoService.UpdatePromoAsync(request, id);
            if (result == null)
                return BadRequest(new { Message = "Failed to create Promo." });

            var response = PromoResponse.MapToDto(result);  
            return Ok(response);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePromo(string id)
        {
            var result = await _promoService.DeletePromoAsync(id);

            if (!result)
                return NotFound(new { Message = "Promo not found." });

            return Ok(new { Message = "Promo deleted successfully." });
 
        }
    }
}
