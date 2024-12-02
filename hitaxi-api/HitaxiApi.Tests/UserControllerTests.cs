using System.Threading.Tasks;
using Xunit;
using Moq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Microsoft.AspNetCore.Identity;
using HitaxiApi.Controllers;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.DTOs.Auth;

public class UserControllerTests
{
    private readonly Mock<UserManager<User>> _mockUserManager;
    private readonly Mock<ILogger<UserController>> _mockLogger;
    private readonly UserController _controller;

    public UserControllerTests()
    {
        _mockUserManager = new Mock<UserManager<User>>(Mock.Of<IUserStore<User>>(), null, null, null, null, null, null, null, null);
        _mockLogger = new Mock<ILogger<UserController>>();
        _controller = new UserController(_mockLogger.Object, _mockUserManager.Object);
    }

    [Fact]
    public async Task UpdateUser_ReturnsBadRequest_ForInvalidModelState()
    {
        // Arrange
        _controller.ModelState.AddModelError("Email", "Required");
        var request = new UpdateUserRequest();

        // Act
        var result = await _controller.UpdateUser(request);

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task UpdateUser_ReturnsNotFound_WhenUserNotFound()
    {
        // Arrange
        var request = new UpdateUserRequest { Email = "test@example.com" };
        _mockUserManager.Setup(x => x.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((User)null);

        // Act
        var result = await _controller.UpdateUser(request);

        // Assert
        Assert.IsType<NotFoundObjectResult>(result);
    }

    [Fact]
    public async Task UpdateUser_ReturnsOk_ForValidRequest()
    {
        // Arrange
        var user = new User { Email = "test@example.com" };
        var request = new UpdateUserRequest { Email = "test@example.com" };
        _mockUserManager.Setup(x => x.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync(user);
        _mockUserManager.Setup(x => x.UpdateAsync(It.IsAny<User>())).ReturnsAsync(IdentityResult.Success);

        // Act
        var result = await _controller.UpdateUser(request);

        // Assert
        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task CreateNewPassword_ReturnsUnauthorized_WhenUserNotFound()
    {
        // Arrange
        var request = new ResetPasswordRequest { NewPassword = "NewPassword123!" };
        _mockUserManager.Setup(x => x.GetUserAsync(It.IsAny<System.Security.Claims.ClaimsPrincipal>())).ReturnsAsync((User)null);

        // Act
        var result = await _controller.CreateNewPassword(request);

        // Assert
        Assert.IsType<UnauthorizedObjectResult>(result);
    }

    [Fact]
    public async Task CreateNewPassword_ReturnsOk_ForValidRequest()
    {
        // Arrange
        var user = new User { Email = "test@example.com" };
        var request = new ResetPasswordRequest { NewPassword = "NewPassword123!" };
        _mockUserManager.Setup(x => x.GetUserAsync(It.IsAny<System.Security.Claims.ClaimsPrincipal>())).ReturnsAsync(user);
        _mockUserManager.Setup(x => x.RemovePasswordAsync(user)).ReturnsAsync(IdentityResult.Success);
        _mockUserManager.Setup(x => x.AddPasswordAsync(user, It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);

        // Act
        var result = await _controller.CreateNewPassword(request);

        // Assert
        Assert.IsType<OkObjectResult>(result);
    }
}
