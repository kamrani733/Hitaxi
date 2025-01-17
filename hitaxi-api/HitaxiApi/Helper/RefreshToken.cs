using HitaxiApi.Models; // Adjust to the namespace where your User class is located
namespace HitaxiApi.Helper
{
  public class RefreshToken
  {
    public int Id { get; set; }
    public required string Token { get; set; }
    public required string UserId { get; set; }
    public DateTime Expires { get; set; }
    public bool IsExpired => DateTime.UtcNow >= Expires;
    public DateTime Created { get; set; }
    public DateTime? Revoked { get; set; }
    public bool IsActive => !IsExpired && Revoked == null;

    public virtual User User { get; set; } = null!;
  }
}
