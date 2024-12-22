using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity;

namespace HitaxiApi.Utils
{
    public class UserValiator : UserValidator<User>
    {
        public override Task<IdentityResult> ValidateAsync(UserManager<User> manager, User user)
        {
            var errors = new List<IdentityError>();

            if (string.IsNullOrEmpty(user.UserName))
            {
                errors.Add(new IdentityError { Description = "Username cannot be empty." });
            }

            if (user.TelegramId == null && string.IsNullOrEmpty(user.Email))
            {
                errors.Add(new IdentityError { Description = "Telegram ID or Email must exist." });
            }

            return Task.FromResult(errors.Count == 0
                ? IdentityResult.Success
                : IdentityResult.Failed(errors.ToArray()));
        }
    }
}
