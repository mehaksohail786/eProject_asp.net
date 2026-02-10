using Microsoft.EntityFrameworkCore;

namespace Post_Office_New_Project.Models
{
    public class appDbContext : DbContext
    {
        public appDbContext(DbContextOptions<appDbContext> options)
            : base(options)
        {
        }

        public DbSet<register> register { get; set; }
        public DbSet<create_emp> create_emp { get; set; }
        public DbSet<send_letter> send_Letters { get; set; }
        public DbSet<User> User { get; set; }

    }
}
