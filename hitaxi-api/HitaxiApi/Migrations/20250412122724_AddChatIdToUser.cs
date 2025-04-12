using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HitaxiApi.Migrations
{
    /// <inheritdoc />
    public partial class AddChatIdToUser : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "NotifKey_auth",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "NotifKey_p256dh",
                table: "AspNetUsers");

            migrationBuilder.RenameColumn(
                name: "NotifKey_url",
                table: "AspNetUsers",
                newName: "ChatId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "ChatId",
                table: "AspNetUsers",
                newName: "NotifKey_url");

            migrationBuilder.AddColumn<string>(
                name: "NotifKey_auth",
                table: "AspNetUsers",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "NotifKey_p256dh",
                table: "AspNetUsers",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");
        }
    }
}
