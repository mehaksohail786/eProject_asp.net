using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Post_Office_New_Project.Models;

namespace Post_Office_New_Project.Controllers
{
    public class AdminController : Controller
    {
        private readonly appDbContext _context;

        public AdminController(appDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult create_emp() => View();

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult create_emp(create_emp ce)
        {
            

            _context.create_emp.Add(ce);
            _context.SaveChanges();

            return RedirectToAction("Index", "Admin");
        }




        public IActionResult ManageEmployees()
        {
            var employees = _context.create_emp
                .AsNoTracking()
                .Select(e => new
                {
                    e.emp_id,
                    e.first_name,
                    e.last_name,
                    e.branch_assignment,
                    e.position_or_role,
                    e.official_email,
                    e.emp_status
                })
                .ToList()
                .Select(e => new Employee
                {
                    EmployeeCode = e.emp_id,
                    FullName = e.first_name + " " + e.last_name,
                    Branch = e.branch_assignment,
                    Position = e.position_or_role,
                    Email = e.official_email,
                    Status = e.emp_status,
                    LastLogin = DateTime.MinValue
                })
                .ToList();


            return View(employees);
        }

    }
}
