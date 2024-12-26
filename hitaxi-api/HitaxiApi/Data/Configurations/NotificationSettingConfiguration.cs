using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace HitaxiApi.Data.Configurations
{
    public class NotificationSettingConfiguration : IEntityTypeConfiguration<NotificationSetting>
    {
        public void Configure(EntityTypeBuilder<NotificationSetting> builder)
        {
            builder
                .HasOne(n => n.User) // NotificationSettings belongs to one User
                .WithOne(u => u.NotificationSetting) // User has one NotificationSettings
                .HasForeignKey<NotificationSetting>(n => n.UserId) // FK on NotificationSettings
                .OnDelete(DeleteBehavior.Cascade); // Ensures NotificationSettings is deleted if User is deleted
        }
    }
}
