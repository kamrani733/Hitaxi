using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using HitaxiApi.Models; // Adjust to the namespace where your User class is located
<<<<<<< HEAD
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

=======
using Microsoft.IdentityModel.Tokens;
>>>>>>> main
namespace HitaxiApi.Helper
{
    public class JwtTokenService
    {
<<<<<<< HEAD
        private const string SecretKey = "SecretKey";
        private const string Issuer = "Issuer";
        private const string Audience = "Audience";
        private const string TokenLifetimeMinutes = "TokenLifetimeMinutes";

        public string GenerateJwtToken(User user, IConfiguration configuration)
        {
            if (user == null) throw new ArgumentNullException(nameof(user));

            var jwtSettings = configuration.GetSection("JwtSettings");
            var secretKey = jwtSettings.GetValue<string>(SecretKey);

            if (string.IsNullOrEmpty(secretKey))
            {
                throw new InvalidOperationException($"{SecretKey} is missing in JwtSettings.");
            }

            var claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Id),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };
=======
        public string GenerateJwtToken(User user, IConfiguration configuration)
        {
            var jwtSettings = configuration.GetSection("JwtSettings");
            var secretKey = jwtSettings.GetValue<string>("SecretKey");

            if (string.IsNullOrEmpty(secretKey))
            {
                throw new InvalidOperationException("SecretKey is missing in JwtSettings.");
            }

            var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            // Add other claims as needed
        };
>>>>>>> main

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

<<<<<<< HEAD
            var tokenLifetime = jwtSettings.GetValue<int>(TokenLifetimeMinutes, 30);

            var token = new JwtSecurityToken(
                issuer: jwtSettings[Issuer],
                audience: jwtSettings[Audience],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(tokenLifetime),
=======
            var token = new JwtSecurityToken(
                issuer: jwtSettings["Issuer"],
                audience: jwtSettings["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(jwtSettings.GetValue<int>("TokenLifetimeMinutes", 30)),
>>>>>>> main
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
