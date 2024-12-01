using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MudBlazorPortailDTI.Migrations
{
    /// <inheritdoc />
    public partial class AjoutDeListFichierProjet : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ProjetId",
                table: "Fichiers",
                type: "nvarchar(450)",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Fichiers_ProjetId",
                table: "Fichiers",
                column: "ProjetId");

            migrationBuilder.AddForeignKey(
                name: "FK_Fichiers_Projets_ProjetId",
                table: "Fichiers",
                column: "ProjetId",
                principalTable: "Projets",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Fichiers_Projets_ProjetId",
                table: "Fichiers");

            migrationBuilder.DropIndex(
                name: "IX_Fichiers_ProjetId",
                table: "Fichiers");

            migrationBuilder.DropColumn(
                name: "ProjetId",
                table: "Fichiers");
        }
    }
}
