using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceEcole.Migrations
{
    /// <inheritdoc />
    public partial class RemoveUserDTO : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Classes_UserDTO_ProfesseurId",
                table: "Classes");

            migrationBuilder.DropIndex(
                name: "IX_Classes_ProfesseurId",
                table: "Classes");

            migrationBuilder.AlterColumn<string>(
                name: "ProfesseurId",
                table: "Classes",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(450)",
                oldNullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "ProfesseurId",
                table: "Classes",
                type: "nvarchar(450)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.CreateIndex(
                name: "IX_Classes_ProfesseurId",
                table: "Classes",
                column: "ProfesseurId");

            migrationBuilder.AddForeignKey(
                name: "FK_Classes_UserDTO_ProfesseurId",
                table: "Classes",
                column: "ProfesseurId",
                principalTable: "UserDTO",
                principalColumn: "Id");
        }
    }
}
