using Microsoft.AspNetCore.Mvc;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
public class AddressController : ControllerBase
{
    private readonly IAddressService _addressService;
    private readonly IUserService _userService;  // New dependency for fetching user info

    public AddressController(IAddressService addressService, IUserService userService)
    {
        _addressService = addressService;
        _userService = userService;  // Injected for fetching user from token
    }

    // Get all saved addresses for a user
    [HttpGet]
    public async Task<IActionResult> GetAllAddresses()
    {
        var userId = await _userService.GetUserIdFromTokenAsync(User);  // Use the service to get the userId

        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized(new { Message = "User not authenticated." });
        }

        var result = await _addressService.GetAllSavedAddresses(userId);
        if (result.Count == 0)
        {
            return Ok(new { Message = "No saved addresses found." });
        }

        return Ok(result);
    }

    // Create a new saved address
    [HttpPost]
    public async Task<IActionResult> CreateAddress([FromBody] CreateAddressRequest request)
    {
        var userId = await _userService.GetUserIdFromTokenAsync(User);  // Use the service to get the userId

        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized(new { Message = "User not authenticated." });
        }

        var result = await _addressService.CreateSavedAddress(userId, request);
        if (result == null)
        {
            return BadRequest(new { Message = "Failed to create address. Please check your input data." });
        }

        return CreatedAtAction(nameof(GetAllAddresses), new { userId = userId }, result);
    }

    // Edit an existing saved address
    [HttpPut("{savedaddressId}")]
    public async Task<IActionResult> EditAddress(string savedaddressId, [FromBody] EditAddressRequest request)
    {
        var result = await _addressService.EditSavedAddress(savedaddressId, request);
        if (result == null)
        {
            return NotFound(new { Message = "Address not found or invalid data provided." });
        }

        return Ok(result);
    }

    // Delete a saved address
    [HttpDelete("{addressId}")]
    public async Task<IActionResult> DeleteAddress(string addressId)
    {
        var result = await _addressService.DeleteSavedAddress(addressId);
        if (!result)
        {
            return NotFound(new { Message = "Address not found." });
        }

        return NoContent();
    }
}
