using Microsoft.EntityFrameworkCore;

namespace successWEBAPP.Models
{
    public class successAPIContext: DbContext
    {
        public virtual DbSet<Discipline> Disciplines { get; set; }
        public virtual DbSet<Grade> Grades { get; set; }
        public virtual DbSet<Student> Students { get; set; }

        public successAPIContext(DbContextOptions<successAPIContext> options) 
            : base(options)
        {
            Database.EnsureCreated();
        }
    }
}
