using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/saved-address")] // Updated route to match the new domain
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
public class SavedAddressController : ControllerBase
{
    private readonly IAddressService _addressService;
    private readonly IUserService _userService;

    public SavedAddressController(IAddressService addressService, IUserService userService)
    {
        _addressService = addressService;
        _userService = userService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllAddresses()
    {
        var userId = await _userService.GetUserIdFromTokenAsync(User);
        if (string.IsNullOrEmpty(userId))
            return Unauthorized(new { Message = "User not authenticated." });

        var savedAddresses = await _addressService.GetAllSavedAddresses(userId);
        if (!savedAddresses.Any())
            return Ok(new { Message = "No saved addresses found." });

        var response = savedAddresses.Select(sa => SavedAddressResponse.MapToDto(sa)).ToList();
        return Ok(response);
    }

    [HttpPost]
    public async Task<IActionResult> CreateAddress([FromBody] CreateAddressRequest request)
    {
        var userId = await _userService.GetUserIdFromTokenAsync(User);
        if (string.IsNullOrEmpty(userId))
            return Unauthorized(new { Message = "User not authenticated." });

        var validationResults = await _addressService.ValidateCreateAddressRequest(request);
        if (validationResults.Any())
        {
            return BadRequest(
                new
                {
                    Message = "Address creation failed due to validation errors.",
                    Errors = validationResults,
                }
            );
        }

        var result = await _addressService.CreateSavedAddress(userId, request);
        if (result == null)
            return BadRequest(new { Message = "Failed to create address." });

        var response = SavedAddressResponse.MapToDto(result);
        return CreatedAtAction(nameof(GetAllAddresses), new { userId }, response);
    }

    [HttpPut("{savedAddressId}")]
    public async Task<IActionResult> EditAddress(
        string savedAddressId,
        [FromBody] EditAddressRequest request
    )
    {
        var validationResults = await _addressService.ValidateEditAddressRequest(request);
        if (validationResults.Any())
        {
            return BadRequest(
                new
                {
                    Message = "Address update failed due to validation errors.",
                    Errors = validationResults,
                }
            );
        }

        var result = await _addressService.EditSavedAddress(savedAddressId, request);
        if (result == null)
            return NotFound(new { Message = "Address not found or invalid data provided." });

        var response = SavedAddressResponse.MapToDto(result);
        return Ok(response);
    }

    [HttpGet("{savedAddressId}")]
    public async Task<IActionResult> GetSavedAddressById(string savedAddressId)
    {
        var userId = await _userService.GetUserIdFromTokenAsync(User);
        if (string.IsNullOrEmpty(userId))
            return Unauthorized(new { Message = "User not authenticated." });

        var savedAddress = await _addressService.GetSavedAddressById(savedAddressId);
        if (savedAddress == null)
            return NotFound(new { Message = "Saved address not found." });

        var response = SavedAddressResponse.MapToDto(savedAddress);
        return Ok(response);
    }

    [HttpDelete("{addressId}")]
    public async Task<IActionResult> DeleteAddress(string addressId)
    {
        var result = await _addressService.DeleteSavedAddress(addressId);
        if (!result)
            return NotFound(new { Message = "Address not found." });

        return Ok(new { Message = "Address deleted successfully." });
    }
}
