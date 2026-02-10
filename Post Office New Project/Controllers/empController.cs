using Microsoft.AspNetCore.Mvc;
using Post_Office_New_Project.Models;

namespace Post_Office_New_Project.Controllers
{
    public class empController : Controller
    {
        private readonly appDbContext _context;

        public empController(appDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            return View();
        }
    }
}
