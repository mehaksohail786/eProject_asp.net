using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using Post_Office_New_Project.Models;
using System;
using System.Diagnostics;

namespace Post_Office_New_Project.Controllers
{
    public class HomeController : Controller
    {
        private readonly appDbContext _context;
        private readonly IWebHostEnvironment _WebHostEnvironment;
//We use Iwebhost environmeent to get the path of the image
//0 references
public HomeController(appDbContext context, IWebHostEnvironment whe) //constructor shortcut: ctor
        {
            this._context = context;
            this._WebHostEnvironment = whe;
        }

        public IActionResult Index() => View();
        public IActionResult Privacy() => View();
        public IActionResult create_emp1() => View();

        public IActionResult register() => View();

        [HttpPost]
        public IActionResult register(register reg)
        {
            if (!ModelState.IsValid) return View(reg);

            _context.register.Add(reg);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
        public IActionResult Edit(int id)
        {
            var Data = _context.User.Find(id); //Select * from User where id =id
            return View(Data);
        }


        public IActionResult send_letter() => View();
        public IActionResult uploadImage() => View();
        [HttpPost]
        //1024 Byte =1KB 1024 KB = 1MB   1024 MB =1 GB
        [RequestFormLimits(MultipartBodyLengthLimit = 1048576000)]
        [RequestSizeLimit(1048576000)]
        //A GUID (globally unique identifier) is a 128-bit text string that represents an identification (ID)
        public IActionResult uploadImage(User pro)
        {
            string filename = "";
            if (pro.userimage != null)
            {
                string uploadFolder = Path.Combine(_WebHostEnvironment.WebRootPath, "Content/Images"); //wwwroot/Content/Images
                filename = Guid.NewGuid().ToString() + " " + pro.userimage.FileName; //filename 983848485454054image.jpg
                string filePath = Path.Combine(uploadFolder, filename); //wwroot/Content/images/ 983848485454054image.jpg
                string extension = Path.GetExtension(pro.userimage.FileName); //JPG Web.p
                if (extension.ToLower() == ".jfif" || extension.ToLower() == ".jpg" || extension.ToLower() == ".png" || extension.ToLower() == ".webp" || extension.ToString() == ".mp4")
                {
                    pro.userimage.CopyTo(new FileStream(filePath, FileMode.Create)); //
                    if (pro.userimage.Length <= 1048576000)
                    {
                        User prod = new User
                        {
                            Name = pro.Name,
                            Email = pro.Email,
                            userimagename = filename,
                            Password = pro.Password,
                            Id = pro.Id,


                        };
                        _context.User.Add(prod);  //insert into db
                        _context.SaveChanges();
                        return RedirectToAction("Index", "Home");
                    }
                    else
                    {
                        TempData["error"] = "File Size is not Valid";
                    }
                }
                else
                {
                    TempData["extension_error"] = "File Extension Not Valid";
                }
            }

            return View();


        }
        [HttpPost]
    
      
        public IActionResult Edit(int id, User pro)
        {
            string filename = "";
            if (pro.userimage != null)
            {
                string uploadFolder = Path.Combine(_WebHostEnvironment.WebRootPath, "Content/Images"); //wwwroot/Content/Images
                filename = Guid.NewGuid().ToString() + " " + pro.userimage.FileName; //filename 983848485454054image.jpg
                string filePath = Path.Combine(uploadFolder, filename); //wwroot/Content/images/ 983848485454054image.jpg
                string extension = Path.GetExtension(pro.userimage.FileName); //JPG Web.p
                if (extension.ToLower() == ".jfif" || extension.ToLower() == ".jpg" || extension.ToLower() == ".png" || extension.ToLower() == ".webp" || extension.ToString() == ".mp4")
                {
                    pro.userimage.CopyTo(new FileStream(filePath, FileMode.Create)); //
                    if (pro.userimage.Length <= 1048576000)
                    {
                        User prod = new User
                        {
                            Name = pro.Name,
                            Email = pro.Email,
                            userimagename = filename,
                            Password = pro.Password,
                            Id = id,


                        };
                        _context.User.Update(prod);  //insert into db
                        _context.SaveChanges();
                        return RedirectToAction("Index", "Home");
                    }
                    else
                    {
                        TempData["error"] = "File Size is not Valid";
                    }
                }
                else
                {
                    TempData["extension_error"] = "File Extension Not Valid";
                }
            }

            return View();


        }

        public IActionResult ViewImage()
        {
            var data = _context.User.ToList();  //Select * from User
            return View(data);
        }

        [HttpPost]
        public IActionResult send_letter(send_letter model)
        {
            if (ModelState.IsValid)
            {
                _context.send_Letters.Add(model);
                _context.SaveChanges();
                return RedirectToAction("send_letter");
            }
            return View(model);
        }
        public IActionResult Logout()
        {
            HttpContext.Session.Clear();   // remove username session
            return RedirectToAction("Index", "Home");
        }


        public IActionResult login() => View();


        [HttpPost]
        public IActionResult Login(register emp_login)
        {
            var loggedinUser = _context.register
                .Where(x => x.email_address == emp_login.email_address
                         && x.create_password == emp_login.create_password)
                .FirstOrDefault();

            if (loggedinUser != null)
            {
                HttpContext.Session.SetString("username", loggedinUser.full_name);
                HttpContext.Session.SetString("role", loggedinUser.Role_of_user);

                // Redirect based on role
                switch (loggedinUser.Role_of_user)
                {
                    case "Admin":
                        return RedirectToAction("Index", "Admin");
                    case "Employee":
                        return RedirectToAction("Index", "Employee");
                    default: // Customer
                        return RedirectToAction("Index", "Home");
                }
            }
            else
            {
                ViewBag.LoginError = "Login Failed";
                return View();
            }
        }





        public IActionResult Error()
        {
            return View(new ErrorViewModel
            {
                RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier
            });
        }
    }
}
