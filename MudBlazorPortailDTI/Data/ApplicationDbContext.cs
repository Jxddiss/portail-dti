using Microsoft.EntityFrameworkCore;

namespace MudBlazorPortailDTI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.UseOpenIddict();

            base.OnModelCreating(modelBuilder);
        }
    }
}
