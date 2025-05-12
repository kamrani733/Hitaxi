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
    public class FAQController : ControllerBase
    {
        private readonly IFAQService _faqService;

        public FAQController(IFAQService faqService)
        {
            _faqService = faqService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllFAQs([FromQuery] string? searchTerm = null)
        {
            var faqs = await _faqService.GetAllFAQs(searchTerm);
            if (!faqs.Any())
                return Ok(new { Message = "No FAQs found." });

            var response = faqs.Select(f => FAQResponse.MapToDto(f)).ToList();
            return Ok(response);
        }

        [HttpPost]
        public async Task<IActionResult> CreateFAQ([FromBody] CreateFAQRequest request)
        {
            var result = await _faqService.CreateFAQ(request);
            if (result == null)
                return BadRequest(new { Message = "Failed to create FAQ." });

            var response = FAQResponse.MapToDto(result);
            return Ok(response);
        }

        [HttpPut("{FAQId}")]
        public async Task<IActionResult> EditFAQ(string FAQId, [FromBody] EditFAQRequest request)
        {
            var result = await _faqService.EditFAQ(FAQId, request);
            if (result == null)
                return NotFound(new { Message = "FAQ not found or invalid data provided." });

            var response = FAQResponse.MapToDto(result);
            return Ok(response);
        }

        [HttpGet("{FAQId}")]
        public async Task<IActionResult> GetFAQById(string FAQId)
        {
            var faq = await _faqService.GetFAQById(FAQId);
            if (faq == null)
                return NotFound(new { Message = "FAQ not found." });

            var response = FAQResponse.MapToDto(faq);
            return Ok(response);
        }

        [HttpDelete("{FAQId}")]
        public async Task<IActionResult> DeleteFAQ(string FAQId)
        {
            var result = await _faqService.DeleteFAQ(FAQId);
            if (!result)
                return NotFound(new { Message = "FAQ not found." });

            return Ok(new { Message = "FAQ deleted successfully." });
        }
    }
}
