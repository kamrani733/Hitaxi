using HitaxiApi.Models;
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
        public async Task<IActionResult> GetUserPromos() {
           var userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });

            return Ok(await _promoService.GetUserPromosAsync(userId));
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
            return Ok(await _promoService.UpdatePromoAsync(request, id));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePromo(string id)
        {
            await _promoService.DeletePromoAsync(id);
            return NoContent();
        }
    }
}
