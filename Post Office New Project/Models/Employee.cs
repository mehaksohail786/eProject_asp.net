namespace Post_Office_New_Project.Models
{
    public class Employee
    {
        public int Id { get; set; }

        public string EmployeeCode { get; set; }   // EMP00123
        public string FullName { get; set; }       // John Smith

        public string Branch { get; set; }
        public string Position { get; set; }

        public string Email { get; set; }

        public string Status { get; set; }         // Active / On Leave / Probation

        public DateTime LastLogin { get; set; }
    }
}