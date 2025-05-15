using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/saved-address")] // Updated route to match the new domain
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
public class SavedAddressController : ControllerBase
{
    private readonly IAddressService _addressService;
    private readonly IUserService _userService;
    private readonly UserManager<User> _userManager;

    public SavedAddressController(
        UserManager<User> userManager,
        IAddressService addressService,
        IUserService userService
    )
    {
        _userManager = userManager;
        _addressService = addressService;
        _userService = userService;
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAllAddresses(
        [FromQuery] string? userId = null,
        [FromQuery] string? searchTerm = null,
        [FromQuery] int pageNumber = 1,
        [FromQuery] int pageSize = 10
    )
    {
        var (savedAddresses, totalCount) = await _addressService.GetAllSavedAddresses(
            userId,
            searchTerm,
            pageNumber,
            pageSize
        );
        if (!savedAddresses.Any())
            return Ok(new { Message = "No saved addresses found." });

        var addresses = savedAddresses.Select(SavedAddressResponse.MapToDto).ToList();
        return Ok(new { totalCount, addresses });
    }

    [HttpGet]
    public async Task<IActionResult> GetUserAddresses([FromQuery] string? userId = null)
    {
        if (string.IsNullOrEmpty(userId))
        {
            userId = await _userService.GetUserIdFromTokenAsync(User);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized(new { Message = "User not authenticated." });
        }

        var savedAddresses = await _addressService.GetUserAllSavedAddresses(userId);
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

        var result = await _addressService.EditAddress(savedAddressId, request);
        if (result == null)
            return NotFound(new { Message = "Address not found or invalid data provided." });

        var response = AddressResponse.MapToDto(result);
        return Ok(response);
    }

    [HttpGet("{addressId}")]
    public async Task<IActionResult> GetAddressById(string addressId)
    {
        var userId = await _userService.GetUserIdFromTokenAsync(User);
        if (string.IsNullOrEmpty(userId))
            return Unauthorized(new { Message = "User not authenticated." });

        var address = await _addressService.GetAddressById(addressId);
        if (address == null)
            return NotFound(new { Message = "Address not found." });
        var response = AddressResponse.MapToDto(address);

        return Ok(response);
    }

    [HttpDelete("{addressId}")]
    public async Task<IActionResult> DeleteAddress(string addressId)
    {
        var result = await _addressService.DeleteAddress(addressId);
        if (!result)
            return NotFound(new { Message = "Address not found." });

        return Ok(new { Message = "Address deleted successfully." });
    }
}
