using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EcommerceApi.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class SchimbaCategoriile : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 1,
                column: "Nume",
                value: "Meditație și mindfulness");

            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 2,
                column: "Nume",
                value: "Evoluție spirituală");

            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 3,
                column: "Nume",
                value: "Terapii complementare");

            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 4,
                column: "Nume",
                value: "Yoga și respirație");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 1,
                column: "Nume",
                value: "Productivitate");

            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 2,
                column: "Nume",
                value: "Obiceiuri și disciplină");

            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 3,
                column: "Nume",
                value: "Comunicare și relații");

            migrationBuilder.UpdateData(
                table: "Categorii",
                keyColumn: "Id",
                keyValue: 4,
                column: "Nume",
                value: "Mindset și motivație");
        }
    }
}
