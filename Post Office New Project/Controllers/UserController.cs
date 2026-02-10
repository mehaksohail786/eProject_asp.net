using Microsoft.AspNetCore.Mvc;
using Post_Office_New_Project.Models;

namespace Post_Office_New_Project.Controllers
{
    public class UserController : Controller
    {
        private readonly appDbContext _context;

        public UserController(appDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            return View();
        }
    }
}
