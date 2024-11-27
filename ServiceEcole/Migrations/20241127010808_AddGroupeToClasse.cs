using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceEcole.Migrations
{
    /// <inheritdoc />
    public partial class AddGroupeToClasse : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Groupe",
                table: "Classes",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Groupe",
                table: "Classes");
        }
    }
}
