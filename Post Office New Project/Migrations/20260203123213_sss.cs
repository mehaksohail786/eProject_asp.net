using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Post_Office_New_Project.Migrations
{
    /// <inheritdoc />
    public partial class sss : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "create_emp",
                columns: table => new
                {
                    id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    first_name = table.Column<string>(type: "varchar(100)", nullable: false),
                    last_name = table.Column<string>(type: "varchar(100)", nullable: false),
                    date_of_birth = table.Column<DateTime>(type: "date", nullable: false),
                    Gender = table.Column<string>(type: "varchar(20)", nullable: false),
                    emp_id = table.Column<string>(type: "varchar(50)", nullable: false),
                    branch_assignment = table.Column<string>(type: "varchar(100)", nullable: false),
                    position_or_role = table.Column<string>(type: "varchar(100)", nullable: false),
                    department = table.Column<string>(type: "varchar(100)", nullable: false),
                    joining_date = table.Column<DateTime>(type: "date", nullable: false),
                    emp_type = table.Column<string>(type: "varchar(50)", nullable: false),
                    reporting_manager = table.Column<string>(type: "varchar(100)", nullable: false),
                    emp_status = table.Column<string>(type: "varchar(50)", nullable: false),
                    official_email = table.Column<string>(type: "varchar(100)", nullable: false),
                    personal_email = table.Column<string>(type: "varchar(100)", nullable: false),
                    official_contact = table.Column<string>(type: "varchar(20)", nullable: false),
                    personal_contact = table.Column<string>(type: "varchar(20)", nullable: false),
                    residential_address = table.Column<string>(type: "varchar(200)", nullable: false),
                    emp_user_name = table.Column<string>(type: "varchar(50)", nullable: false),
                    initial_password = table.Column<string>(type: "varchar(100)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_create_emp", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "register",
                columns: table => new
                {
                    registeration_id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    full_name = table.Column<string>(type: "varchar(100)", nullable: false),
                    email_address = table.Column<string>(type: "varchar(100)", nullable: false),
                    mobile_number = table.Column<string>(type: "varchar(20)", nullable: false),
                    date_of_birth = table.Column<DateTime>(type: "date", nullable: false),
                    address = table.Column<string>(type: "varchar(200)", nullable: false),
                    create_password = table.Column<string>(type: "varchar(100)", nullable: false),
                    Role_of_user = table.Column<string>(type: "varchar(200)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_register", x => x.registeration_id);
                });

            migrationBuilder.CreateTable(
                name: "send_Letters",
                columns: table => new
                {
                    send_letter_id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    full_name = table.Column<string>(type: "varchar(100)", nullable: false),
                    mobile_number = table.Column<string>(type: "varchar(20)", nullable: false),
                    return_address = table.Column<string>(type: "varchar(200)", nullable: false),
                    complete_address = table.Column<string>(type: "varchar(200)", nullable: false),
                    city = table.Column<string>(type: "varchar(50)", nullable: false),
                    state = table.Column<string>(type: "varchar(50)", nullable: false),
                    pin_code = table.Column<string>(type: "varchar(10)", nullable: false),
                    weight = table.Column<int>(type: "int", nullable: false),
                    number_of_pages = table.Column<int>(type: "int", nullable: false),
                    content_type = table.Column<string>(type: "varchar(50)", nullable: false),
                    payment_method = table.Column<string>(type: "varchar(50)", nullable: false),
                    Delivery_time = table.Column<DateTime>(type: "date", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_send_Letters", x => x.send_letter_id);
                });

            migrationBuilder.CreateTable(
                name: "User",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "Varchar(50)", nullable: false),
                    Email = table.Column<string>(type: "Varchar(50)", nullable: false),
                    Password = table.Column<string>(type: "Varchar(50)", nullable: false),
                    userimagename = table.Column<string>(type: "Varchar(500)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_User", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "create_emp");

            migrationBuilder.DropTable(
                name: "register");

            migrationBuilder.DropTable(
                name: "send_Letters");

            migrationBuilder.DropTable(
                name: "User");
        }
    }
}
