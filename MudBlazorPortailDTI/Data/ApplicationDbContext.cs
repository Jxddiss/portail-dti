using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<DTIUser> Users { get; set; }
        public DbSet<Fichier> Fichiers { get; set; }
        public DbSet<Tutoriel> Tutoriels { get; set; }
        public DbSet<Evenement> Evenements { get; set; }
        public DbSet<Projet> Projets { get; set; }
        public DbSet<Tache> Taches { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

		protected override void OnModelCreating(ModelBuilder builder)
		{
			builder.Entity<DTIUser>()
				.HasIndex(u => u.AuthServerId)
				.IsUnique();
		}
	}
}
