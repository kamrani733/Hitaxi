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
    public class PolicyController : ControllerBase
    {
        private readonly IPolicyService _policyService;

        public PolicyController(IPolicyService policyService)
        {
            _policyService = policyService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllPolicies([FromQuery] string? searchTerm = null)
        {
            var policies = await _policyService.GetAllPolicies(searchTerm);
            if (!policies.Any())
                return Ok(new { Message = "No policies found." });

            var response = policies.Select(f => PolicyResponse.MapToDto(f)).ToList();
            return Ok(response);
        }

        [HttpPost]
        public async Task<IActionResult> CreatePolicy([FromBody] CreatePolicyRequest request)
        {
            var result = await _policyService.CreatePolicy(request);
            if (result == null)
                return BadRequest(new { Message = "Failed to create Policy." });

            var response = PolicyResponse.MapToDto(result);
            return Ok(response);
        }

        [HttpPut("{PolicyId}")]
        public async Task<IActionResult> EditPolicy(
            string policyId,
            [FromBody] EditPolicyRequest request
        )
        {
            var result = await _policyService.EditPolicy(policyId, request);
            if (result == null)
                return NotFound(new { Message = "Policy not found or invalid data provided." });

            var response = PolicyResponse.MapToDto(result);
            return Ok(response);
        }

        [HttpGet("{PolicyId}")]
        public async Task<IActionResult> GetPolicyById(string PolicyId)
        {
            var policy = await _policyService.GetPolicyById(PolicyId);
            if (policy == null)
                return NotFound(new { Message = "Policy not found." });

            var response = PolicyResponse.MapToDto(policy);
            return Ok(response);
        }

        [HttpDelete("{PolicyId}")]
        public async Task<IActionResult> DeletePolicy(string PolicyId)
        {
            var result = await _policyService.DeletePolicy(PolicyId);
            if (!result)
                return NotFound(new { Message = "Policy not found." });

            return Ok(new { Message = "Policy deleted successfully." });
        }
    }
}
