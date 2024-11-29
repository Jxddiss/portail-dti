using Microsoft.EntityFrameworkCore;
using PortailTutoratAPI.Models;

namespace PortailTutoratAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<User> Users { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<User>()
                .HasIndex(u => u.AuthServerId)
                .IsUnique();
        }
    }
}
