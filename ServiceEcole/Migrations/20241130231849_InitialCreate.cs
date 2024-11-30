using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceEcole.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Cours",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CourseCode = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Cours", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AnnonceDTO",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    content = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ClasseId = table.Column<string>(type: "nvarchar(450)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AnnonceDTO", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Classes",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    CoursId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProfesseurId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Groupe = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Classes", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Classes_Cours_CoursId",
                        column: x => x.CoursId,
                        principalTable: "Cours",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "RemiseDTO",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Type = table.Column<int>(type: "int", nullable: false),
                    DateStart = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateEnd = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ClasseId = table.Column<string>(type: "nvarchar(450)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RemiseDTO", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RemiseDTO_Classes_ClasseId",
                        column: x => x.ClasseId,
                        principalTable: "Classes",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    AuthServerId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ClasseId = table.Column<string>(type: "nvarchar(450)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Users_Classes_ClasseId",
                        column: x => x.ClasseId,
                        principalTable: "Classes",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "FichierDTO",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    FileName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FilePath = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DateSubmitted = table.Column<DateTime>(type: "datetime2", nullable: false),
                    StudentId = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ClasseId = table.Column<string>(type: "nvarchar(450)", nullable: true),
                    RemiseDTOId = table.Column<string>(type: "nvarchar(450)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FichierDTO", x => x.Id);
                    table.ForeignKey(
                        name: "FK_FichierDTO_Classes_ClasseId",
                        column: x => x.ClasseId,
                        principalTable: "Classes",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_FichierDTO_RemiseDTO_RemiseDTOId",
                        column: x => x.RemiseDTOId,
                        principalTable: "RemiseDTO",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_AnnonceDTO_ClasseId",
                table: "AnnonceDTO",
                column: "ClasseId");

            migrationBuilder.CreateIndex(
                name: "IX_Classes_CoursId",
                table: "Classes",
                column: "CoursId");

            migrationBuilder.CreateIndex(
                name: "IX_Classes_ProfesseurId",
                table: "Classes",
                column: "ProfesseurId");

            migrationBuilder.CreateIndex(
                name: "IX_FichierDTO_ClasseId",
                table: "FichierDTO",
                column: "ClasseId");

            migrationBuilder.CreateIndex(
                name: "IX_FichierDTO_RemiseDTOId",
                table: "FichierDTO",
                column: "RemiseDTOId");

            migrationBuilder.CreateIndex(
                name: "IX_RemiseDTO_ClasseId",
                table: "RemiseDTO",
                column: "ClasseId");

            migrationBuilder.CreateIndex(
                name: "IX_Users_AuthServerId",
                table: "Users",
                column: "AuthServerId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Users_ClasseId",
                table: "Users",
                column: "ClasseId");

            migrationBuilder.AddForeignKey(
                name: "FK_AnnonceDTO_Classes_ClasseId",
                table: "AnnonceDTO",
                column: "ClasseId",
                principalTable: "Classes",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Classes_Users_ProfesseurId",
                table: "Classes",
                column: "ProfesseurId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Users_Classes_ClasseId",
                table: "Users");

            migrationBuilder.DropTable(
                name: "AnnonceDTO");

            migrationBuilder.DropTable(
                name: "FichierDTO");

            migrationBuilder.DropTable(
                name: "RemiseDTO");

            migrationBuilder.DropTable(
                name: "Classes");

            migrationBuilder.DropTable(
                name: "Cours");

            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
