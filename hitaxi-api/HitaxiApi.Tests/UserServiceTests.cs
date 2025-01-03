#nullable enable  // Enable nullable reference types in this file
using System.Security.Claims;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Logging;
using Moq;
using Xunit;

public class UserServiceTests
{
    private readonly Mock<UserManager<User>> _userManagerMock;
    private readonly Mock<ILogger<UserService>> _loggerMock;
    private readonly Mock<IUserRepository> _userRepositoryMock;  // Add this mock
    private readonly UserService _userService;

    public UserServiceTests()
    {
        _userManagerMock = MockUserManager();
        _loggerMock = new Mock<ILogger<UserService>>();
        _userRepositoryMock = new Mock<IUserRepository>();  // Initialize the IUserRepository mock
        _userService = new UserService(_userManagerMock.Object, _loggerMock.Object, _userRepositoryMock.Object);  // Pass the mock to the constructor
    }

    private Mock<UserManager<User>> MockUserManager()
    {
        var store = new Mock<IUserStore<User>>();
        return new Mock<UserManager<User>>(
            store.Object,
            null,
            null,
            null,
            null,
            null,
            null,
            null,
            null
        );
    }

    // Helper method to create a ClaimsPrincipal
    private ClaimsPrincipal CreateClaimsPrincipal(string userId)
    {
        var identity = new ClaimsIdentity(new[] { new Claim(ClaimTypes.NameIdentifier, userId) });
        return new ClaimsPrincipal(identity);
    }
}
