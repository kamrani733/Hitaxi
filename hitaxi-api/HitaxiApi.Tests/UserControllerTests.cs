using HitaxiApi;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Mvc.Testing;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using Newtonsoft.Json;
using Xunit;
using HitaxiApi.DTOs.Auth;

namespace HitaxiApi.Tests
{
    public class UserControllerTests : IClassFixture<WebApplicationFactory<Program>>  // Changed from Startup to Program
    {
        private readonly WebApplicationFactory<Program> _factory;  // Changed from Startup to Program

        public UserControllerTests(WebApplicationFactory<Program> factory)  // Changed from Startup to Program
        {
            _factory = factory;
        }

        // Test the UpdateUser endpoint (PUT /api/user/setup-profile)
        [Fact]
        public async Task UpdateUser_ReturnsOkResponse_WithValidData()
        {
            // Arrange: Create HTTP client
            var client = _factory.CreateClient();

            // Create valid request data
            var request = new UpdateUserRequest
            {
                Email = "testuser@example.com",
                FirstName = "John",
                LastName = "Doe",
                ProfileImageUrl = "https://example.com/profile.jpg",
                PhoneNumber = "1234567890",
                Gender = "Male",
                DateOfBirth = "1990-01-01"
            };

            var content = new StringContent(JsonConvert.SerializeObject(request), Encoding.UTF8, "application/json");

            // Act: Send PUT request
            var response = await client.PutAsync("/api/user/setup-profile", content);

            // Assert: Verify the response status and content
            response.EnsureSuccessStatusCode(); // Check 200 OK
            var responseString = await response.Content.ReadAsStringAsync();
            Assert.Contains("Your User Data has been Updated successfully", responseString); // Check success message
        }

          }
}
