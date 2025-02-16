using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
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
    public class StripeController(
        IConfiguration configuration,
        IStripeService stripeService,
        CustomerService customerService,
        ProductService productService
    ) : ControllerBase
    {
        private readonly IStripeService _stripeService = stripeService;
        private readonly IConfiguration _configuration = configuration;
        private readonly CustomerService _customerService = customerService;
        private readonly ProductService _productService = productService;
        private readonly SessionService _sessionService = new SessionService();

        [HttpPost("buy-subscription")]
        public async Task<IActionResult> Pay([FromBody] BuySubscriptionRequest request)
        {
            var stripeSettings = _configuration.GetSection("Stripe");
            StripeConfiguration.ApiKey = stripeSettings.GetValue<string>("SecretKey");

            // If the price is a one-time price, use 'payment' mode
            var options = new SessionCreateOptions
            {
                LineItems = new List<SessionLineItemOptions>
                {
                    new SessionLineItemOptions { Price = request.PriceId, Quantity = 1 },
                },
                Mode = "payment", // Using payment for one-time payment
                SuccessUrl = stripeSettings["SuccessUrl"],
                CancelUrl = stripeSettings["CancelUrl"],
            };

            var customerId = await _stripeService.GetCustomerIdByEmail(request.Email);
            options.Customer = customerId;

            try
            {
                Session session = _sessionService.Create(options);
                return Ok(new { session.Url });
            }
            catch (StripeException ex)
            {
                return BadRequest(new { ex.Message });
            }
        }

        [HttpPost("create-customer")]
        public async Task<IActionResult> CreateCustomer([FromBody] CreateCustomerRequest request)
        {
            var existingCustomerId = await _stripeService.GetCustomerIdByEmail(request.Email);
            if (!string.IsNullOrEmpty(existingCustomerId))
            {
                return Ok(new { customerId = existingCustomerId });
            }

            // Get Stripe API key
            var stripeSettings = _configuration.GetSection("Stripe");
            StripeConfiguration.ApiKey = stripeSettings.GetValue<string>("SecretKey");

            // Create customer in Stripe
            var customerOptions = new CustomerCreateOptions
            {
                Name = request.Name,
                Email = request.Email,
            };
            var customer = await _customerService.CreateAsync(customerOptions);

            // Convert to StripeCustomer model for DB storage
            var stripeCustomer = new StripeCustomer
            {
                Name = customer.Name,
                Email = customer.Email,
                CustomerId = customer.Id,
            };

            // Save customer in DB
            var customerService = await _stripeService.CreateStripeCustomer(stripeCustomer);
            if (customerService == null)
                return BadRequest(new { Message = "Failed to Create Stripe Customer." });

            return Ok(stripeCustomer);
        }

        // Add to StripeController.cs
        [HttpPost("custom-payment")]
        public async Task<IActionResult> CustomPaymentAsync([FromBody] CustomPaymentRequest request)
        {
            var stripeSettings = _configuration.GetSection("Stripe");
            StripeConfiguration.ApiKey = stripeSettings.GetValue<string>("SecretKey");

            // Validate currency
            var validCurrencies = new List<string> { "usd", "uah" };
            if (!validCurrencies.Contains(request.Currency.ToLower()))
            {
                return BadRequest(
                    new { message = "Invalid currency. Only USD and UAH are allowed." }
                );
            }

            var options = new SessionCreateOptions
            {
                LineItems = new List<SessionLineItemOptions>
                {
                    new SessionLineItemOptions
                    {
                        PriceData = new SessionLineItemPriceDataOptions
                        {
                            Currency = request.Currency.ToLower(), // Use the currency passed in the request
                            UnitAmount = request.Amount * 100, // Convert to cents
                            ProductData = new SessionLineItemPriceDataProductDataOptions
                            {
                                Name = "Custom Payment",
                            },
                        },
                        Quantity = 1,
                    },
                },
                Mode = "payment",
                SuccessUrl = stripeSettings["SuccessUrl"],
                CancelUrl = stripeSettings["CancelUrl"],
            };

            var customerId = await _stripeService.GetCustomerIdByEmail(request.Email);
            options.Customer = customerId;

            try
            {
                Session session = _sessionService.Create(options);
                return Ok(new { session.Url });
            }
            catch (StripeException ex)
            {
                return BadRequest(new { ex.Message });
            }
        }

        [HttpGet("get-subscriptions")]
        public async Task<IActionResult> GetSubscriptions()
        {
            var stripeSettings = _configuration.GetSection("Stripe");
            StripeConfiguration.ApiKey = stripeSettings.GetValue<string>("SecretKey");
            var options = new ProductListOptions
            {
                Expand = new List<string> { "data.default_price" },
                Active = true,
            };
            var products = await _productService.ListAsync(options);
            return Ok(products);
        }
    }
}
