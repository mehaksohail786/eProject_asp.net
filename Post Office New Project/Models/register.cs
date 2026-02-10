using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Post_Office_New_Project.Models
{
    public class register
    {
        [Key]
        public int registeration_id { get; set; }

        [Required, Column(TypeName = "varchar(100)")]
        public string full_name { get; set; }

        [Required, Column(TypeName = "varchar(100)")]
        public string email_address { get; set; }

        [Required, Column(TypeName = "varchar(20)")]
        public string mobile_number { get; set; }

        [Required, Column(TypeName = "date")]
        public DateTime date_of_birth { get; set; }

        [Column(TypeName = "varchar(200)")]
        public string address { get; set; }

        [Required, Column(TypeName = "varchar(100)")]
        public string create_password { get; set; }

        [NotMapped]
        public string confirm_password { get; set; }
        [Column(TypeName = "varchar(200)")]
        public string Role_of_user { get; set; } = "user ";
    }
}
