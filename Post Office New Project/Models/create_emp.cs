using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Post_Office_New_Project.Models
{
    public class create_emp
    {
        [Key]
        public int id { get; set; }

        [Required]
        [Column(TypeName = "varchar(100)")]
        public string first_name { get; set; }

        [Required]
        [Column(TypeName = "varchar(100)")]
        public string last_name { get; set; }

        [Required]
        [Column(TypeName = "date")]
        public DateTime date_of_birth { get; set; }

        [Column(TypeName = "varchar(20)")]
        public string Gender { get; set; }

        // FIXED: int ➜ string
        [Required]
        [Column(TypeName = "varchar(50)")]
        public string emp_id { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string branch_assignment { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string position_or_role { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string department { get; set; }

        [Column(TypeName = "date")]
        public DateTime joining_date { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string emp_type { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string reporting_manager { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string emp_status { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string official_email { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string personal_email { get; set; }

        // FIXED: int ➜ string
        [Column(TypeName = "varchar(20)")]
        public string official_contact { get; set; }

        // FIXED: int ➜ string
        [Column(TypeName = "varchar(20)")]
        public string personal_contact { get; set; }

        [Column(TypeName = "varchar(200)")]
        public string residential_address { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string emp_user_name { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string initial_password { get; set; }
    }
}
