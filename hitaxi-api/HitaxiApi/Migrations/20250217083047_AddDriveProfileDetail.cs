using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HitaxiApi.Migrations
{
    /// <inheritdoc />
    public partial class AddDriveProfileDetail : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "LicenseNo",
                table: "DriverProfiles",
                newName: "LicenseNumber");

            migrationBuilder.AddColumn<string>(
                name: "LicenseImgUrl",
                table: "DriverProfiles",
                type: "longtext",
                nullable: false)
                .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "LicenseImgUrl",
                table: "DriverProfiles");

            migrationBuilder.RenameColumn(
                name: "LicenseNumber",
                table: "DriverProfiles",
                newName: "LicenseNo");
        }
    }
}
