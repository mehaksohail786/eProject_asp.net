using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Post_Office_New_Project.Models
{
    public class send_letter
    {
        [Key]
        public int send_letter_id { get; set; }

        [Required, Column(TypeName = "varchar(100)")]
        public string full_name { get; set; }

        [Column(TypeName = "varchar(20)")]
        public string mobile_number { get; set; }

        [Column(TypeName = "varchar(200)")]
        public string return_address { get; set; }

        [Column(TypeName = "varchar(200)")]
        public string complete_address { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string city { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string state { get; set; }

        [Column(TypeName = "varchar(10)")]
        public string pin_code { get; set; }

        public int weight { get; set; }
        public int number_of_pages { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string content_type { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string payment_method { get; set; }

        [Column(TypeName = "date")]
        public DateTime Delivery_time { get; set; }
    }
}
