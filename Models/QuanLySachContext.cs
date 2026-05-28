using Microsoft.EntityFrameworkCore;

namespace QuanLySach.Models
{
    public class QuanLySachContext : DbContext
    {
        public QuanLySachContext(DbContextOptions<QuanLySachContext> options) : base(options)
        {
        }

        public DbSet<Sach> Sachs { get; set; }
    }
}
