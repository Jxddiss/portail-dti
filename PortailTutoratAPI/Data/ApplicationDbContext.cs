using Microsoft.EntityFrameworkCore;
using PortailTutoratAPI.Models;

namespace PortailTutoratAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<User> Users { get; set; }
        public DbSet<Appointment> Appointments { get; set; }
        public DbSet<TutoratFile> Files { get; set; }
        public DbSet<Conversation> Conversations { get; set; }
        public DbSet<Message> Messages { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<User>()
                .HasIndex(u => u.Id)
                .IsUnique();

            builder.Entity<Appointment>().HasOne(a => a.Tutor)
                .WithMany()
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<Appointment>().HasOne(a => a.Tutored)
                .WithMany()
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
