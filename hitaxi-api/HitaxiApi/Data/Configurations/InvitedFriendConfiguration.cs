using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using HitaxiApi.Models;

namespace HitaxiApi.Data.Configurations
{
    public class InvitedFriendConfiguration : IEntityTypeConfiguration<InviteFriend>
    {
        public void Configure(EntityTypeBuilder<InviteFriend> builder)
        {
            builder
                .HasOne(c => c.User)  // Ensure we're referring to the User entity
                .WithMany(u => u.InviteFriends)  // User can have multiple invited friends
                .HasForeignKey(c => c.InviterId) // Key pointing to the inviter (User)
                .OnDelete(DeleteBehavior.Cascade); // Ensure deletion of InviteFriend when the User is deleted
        }
    }
}
