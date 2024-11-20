using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HitaxiApi.Migrations
{
    /// <inheritdoc />
    public partial class renameToGender : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Sex",
                table: "AspNetUsers",
                newName: "Gender");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Gender",
                table: "AspNetUsers",
                newName: "Sex");
        }
    }
}
