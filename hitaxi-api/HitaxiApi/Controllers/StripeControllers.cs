using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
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
        private readonly IUserService _userService;
        private readonly IStripeService _stripeService;
        private readonly IConfiguration _configuration;
        private readonly CustomerService _customerService;
        private readonly ProductService _productService;
        private readonly UserManager<User> _userManager;
        private readonly SessionService _sessionService = new SessionService();

        public StripeController(
            IConfiguration configuration,
            IStripeService stripeService,
            CustomerService customerService,
            UserManager<User> userManager,
            ProductService productService,
            IUserService userService
        )
        {
            _configuration = configuration;
            _stripeService = stripeService;
            _customerService = customerService;
            _userManager = userManager;
            _productService = productService;
            _userService = userService;
        }

        private static readonly Dictionary<string, DriverSubscription> SubscriptionMapping = new()
        {
            { "HiTaxi One Day Subscription", DriverSubscription.OneDay },
            { "HiTaxi Three Days Subscription", DriverSubscription.ThreeDays },
            { "HiTaxi One Week Subscription", DriverSubscription.SevenDays },
            { "HiTaxi Fortnight Subscription", DriverSubscription.FourteenDays },
            { "HiTaxi One Month Subscription", DriverSubscription.Monthly },
        };

        private static bool TryGetSubscriptionType(
            string subscriptionName,
            out DriverSubscription subscription
        )
        {
            return SubscriptionMapping.TryGetValue(subscriptionName, out subscription);
        }

        [HttpPost("buy-subscription")]
        public async Task<IActionResult> Pay([FromBody] BuySubscriptionRequest request)
        {
            var stripeSettings = _configuration.GetSection("Stripe");
            StripeConfiguration.ApiKey = stripeSettings.GetValue<string>("SecretKey");

            var priceService = new PriceService();
            var productService = new ProductService();

            var price = priceService.Get(request.PriceId);
            if (price == null)
            {
                return BadRequest("Invalid Price ID.");
            }

            // Step 2: Get the Product using the Product ID
            var product = productService.Get(price.ProductId);
            if (product == null)
            {
                return BadRequest("Invalid Product.");
            }

            // Step 3: Extract the product name
            string productName = product.Name;
            // Step 4: Map Product Name to Subscription Type
            if (!TryGetSubscriptionType(productName, out DriverSubscription newSubscription))
            {
                return BadRequest("Invalid subscription type.");
            }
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
                // Get User by Email
                var user = await _userManager.FindByEmailAsync(request.Email);
                if (user == null)
                {
                    return Unauthorized("Invalid login attempt.");
                }

                var updatedDriver = await _userService.EditDriverSubscription(
                    user.Id,
                    newSubscription
                );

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
