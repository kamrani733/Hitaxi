using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Responses;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Stripe;
using Stripe.Checkout;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class StripeController : ControllerBase
    {
        private readonly IStripeService _stripeService;
        private readonly IUserService _userService;
        private readonly IConfiguration _configuration;

        public StripeController(
            IConfiguration configuration,
            IUserService userService,
            IStripeService stripeService
        )
        {
            _configuration = configuration;
            _userService = userService;
            _stripeService = stripeService;
        }

        [HttpPost("pay")]
        public IActionResult Pay([FromBody] string priceId)
        {
            var stripeSettings = _configuration.GetSection("Stripe");
            StripeConfiguration.ApiKey = stripeSettings.GetValue<string>("SecretKey");
            var options = new SessionCreateOptions
            {
                LineItems = new List<SessionLineItemOptions>
                {
                    new SessionLineItemOptions { Price = priceId, Quantity = 1 },
                },
                Mode = "payment",
                SuccessUrl = stripeSettings["SuccessUrl"],
                CancelUrl = stripeSettings["CancelUrl"],
            };
            var service = new SessionService();
            Session session = service.Create(options);
            return Ok(new { session.Url });
        }
    }
}
