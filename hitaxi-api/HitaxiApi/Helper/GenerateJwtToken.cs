using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using HitaxiApi.Models; // Adjust to the namespace where your User class is located
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace HitaxiApi.Helper
{
    public class JwtTokenService
    {
        private const string SecretKey = "SecretKey";
        private const string Issuer = "Issuer";
        private const string Audience = "Audience";
        private const string TokenLifetimeMinutes = "TokenLifetimeMinutes";

        public string GenerateJwtToken(User user, IConfiguration configuration)
        {
            if (user == null)
                throw new ArgumentNullException(nameof(user));

            var jwtSettings = configuration.GetSection("JwtSettings");
            var secretKey = jwtSettings.GetValue<string>(SecretKey);
            var tokenLifetimeMinutes = jwtSettings.GetValue<int>("ExpiresInMinutes", 60); // Default 30 minutes

            if (string.IsNullOrEmpty(secretKey))
            {
                throw new InvalidOperationException($"{SecretKey} is missing in JwtSettings.");
            }

            // Add null checks or provide defaults for user properties
            var claims = new List<Claim>
            {
                new Claim(
                    JwtRegisteredClaimNames.Sub,
                    user.Id
                        ?? throw new ArgumentNullException(
                            nameof(user.Id),
                            "User ID cannot be null"
                        )
                ),
                new Claim(
                    JwtRegisteredClaimNames.Email,
                    user.Email
                        ?? throw new ArgumentNullException(
                            nameof(user.Email),
                            "User Email cannot be null"
                        )
                ),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: jwtSettings[Issuer],
                audience: jwtSettings[Audience],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(tokenLifetimeMinutes),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
