using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HitaxiApi.Migrations
{
    /// <inheritdoc />
    public partial class ImgAndDocUrl : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "VehicleImgUrl",
                table: "Vehicles",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "DriveInfoDocUrl",
                table: "DriverProfiles",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "VehicleImgUrl",
                table: "Vehicles");

            migrationBuilder.DropColumn(
                name: "DriveInfoDocUrl",
                table: "DriverProfiles");
        }
    }
}
