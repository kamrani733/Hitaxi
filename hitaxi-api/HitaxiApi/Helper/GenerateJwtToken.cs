using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using HitaxiApi.Models; // Adjust to the namespace where your User class is located
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

namespace HitaxiApi.Helper
{
    public class JwtTokenService
    {
        private const string SecretKey = "SecretKey";
        private const string Issuer = "Issuer";
        private const string Audience = "Audience";
        private readonly IUserService _userService;

        private readonly UserManager<User> _userManager;

        public JwtTokenService(UserManager<User> userManager, IUserService userService)
        {
            _userService = userService;
            _userManager = userManager ?? throw new ArgumentNullException(nameof(userManager));
        }

        public async Task<string> GenerateRefreshTokenAsync(
            string userId,
            IConfiguration configuration
        )
        {
            var jwtSettings = configuration.GetSection("JwtSettings");

            var refreshTokenLifetime = jwtSettings.GetValue<int>(
                "RefreshTokenLifetimeMinutes",
                1440
            );

            var refreshToken = new RefreshToken
            {
                Token = Guid.NewGuid().ToString(), // Generate a unique token
                UserId = userId,
                Created = DateTime.UtcNow,
                Expires = DateTime.UtcNow.AddMinutes(refreshTokenLifetime), // Set token expiry
            };
            return await _userService.GenerateRefreshToken(refreshToken);
        }

        public async Task<User?> ValidateRefreshTokenAsync(
            string refreshToken,
            IConfiguration configuration
        )
        {
            var refreshTokenEntity = await _userService.GetRefreshToken(refreshToken);

            if (refreshTokenEntity == null || refreshTokenEntity.Expires < DateTime.UtcNow)
            {
                return null; // Token is invalid or expired
            }
            var user = await _userManager.FindByIdAsync(refreshTokenEntity.UserId);
            return user;
        }

        public async Task<(string AccessToken, string RefreshToken)> GenerateJwtTokenAsync(
            User user,
            IConfiguration configuration
        )
        {
            if (user == null)
                throw new ArgumentNullException(nameof(user));

            var jwtSettings = configuration.GetSection("JwtSettings");
            var secretKey = jwtSettings.GetValue<string>(SecretKey);
            var accessTokenLifetime = jwtSettings.GetValue<int>("AccessTokenLifetimeMinutes", 15);
            var refreshTokenLifetime = jwtSettings.GetValue<int>(
                "RefreshTokenLifetimeMinutes",
                1440
            );

            if (string.IsNullOrEmpty(secretKey))
            {
                throw new InvalidOperationException($"{SecretKey} is missing in JwtSettings.");
            }
            var userRoles = await _userManager.GetRolesAsync(user);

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
            // Claims for Access Token
            if (userRoles.Count > 1 && userRoles.Contains("User"))
            {
                userRoles.Remove("User");
            }

            claims.AddRange(userRoles.Select(role => new Claim(ClaimTypes.Role, role)));

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var accessToken = new JwtSecurityToken(
                issuer: jwtSettings[Issuer],
                audience: jwtSettings[Audience],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(accessTokenLifetime),
                signingCredentials: creds
            );

            var refreshToken = await GenerateRefreshTokenAsync(user.Id, configuration);

            return (
                AccessToken: new JwtSecurityTokenHandler().WriteToken(accessToken),
                RefreshToken: refreshToken
            );
        }
    }
}
