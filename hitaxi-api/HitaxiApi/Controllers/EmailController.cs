using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HitaxiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public class EmailController : ControllerBase
    {
        private readonly IEmailService _emailService;
        private readonly IConfiguration _configuration;
        public EmailController(
            IEmailService emailService,
            IConfiguration configuration

        )
        {
          _configuration = configuration;
          _emailService = emailService ?? throw new ArgumentNullException(nameof(emailService));
        }

        [HttpPost("sends")]
        public IActionResult SendEmail([FromBody] SendEmailRequest request)
        {
            try
            {
                // Directly call the email service to send the email
                _emailService.SendEmail(request);
                return Ok(new { message = "Email sent successfully" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }



    }
}
