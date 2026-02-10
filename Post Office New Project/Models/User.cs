using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Post_Office_New_Project.Models;

public partial class User
{
   
        [Key]
        public int Id { get; set; }
        [Column(TypeName = "Varchar(50)")]
        [Required(ErrorMessage = "Please Enter User's name")]
        public string Name { get; set; }
        [Column(TypeName = "Varchar(50)")]
        [Required(ErrorMessage = "Please Enter Your email")]
        public string Email { get; set; }
        [Column(TypeName = "Varchar(50)")]
        [Required(ErrorMessage = "Please Enter Your password")]
        public string Password { get; set; }
        [NotMapped]
        public IFormFile userimage { get; set; }
        [Column(TypeName = "Varchar(500)")]
        [Required(ErrorMessage = "Please Upload your Profile")]
        public string userimagename { get; set; }
    }


