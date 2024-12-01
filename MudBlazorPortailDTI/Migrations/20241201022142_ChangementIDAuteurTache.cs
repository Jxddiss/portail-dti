using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MudBlazorPortailDTI.Migrations
{
    /// <inheritdoc />
    public partial class ChangementIDAuteurTache : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Taches_Users_AuteurId",
                table: "Taches");

            migrationBuilder.DropIndex(
                name: "IX_Taches_AuteurId",
                table: "Taches");

            migrationBuilder.AlterColumn<string>(
                name: "AuteurId",
                table: "Taches",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(450)");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "AuteurId",
                table: "Taches",
                type: "nvarchar(450)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.CreateIndex(
                name: "IX_Taches_AuteurId",
                table: "Taches",
                column: "AuteurId");

            migrationBuilder.AddForeignKey(
                name: "FK_Taches_Users_AuteurId",
                table: "Taches",
                column: "AuteurId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
