// ServiceEcole/Data/SchoolContext.cs
using Microsoft.EntityFrameworkCore;
using ServiceEcole.Models;

namespace ServiceEcole.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<Cours> Cours { get; set; }
        public DbSet<Classe> Classes { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Cours>()
                .HasMany(c => c.Classes)
                .WithOne(cl => cl.Cours)
                .HasForeignKey(cl => cl.CoursId);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.AuthServerId)
                .IsUnique();
        }
    }
}