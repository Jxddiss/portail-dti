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
        public DbSet<Conversation> Conversations { get; set; }
        public DbSet<Message> Messages { get; set; }
        public DbSet<Remise> Remises { get; set; }
        public DbSet<Note> Notes { get; set; }
        public DbSet<PublicationEtudiant> PublicationsEtudiants { get; set; }
        public DbSet<Commentaire> Commentaires { get; set; }
        
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<DTIUser>()
                .HasIndex(u => u.AuthServerId)
                .IsUnique();

            builder.Entity<Conversation>()
                .HasOne(c => c.Utilisateur1)
                .WithMany()
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<Conversation>()
                .HasOne(c => c.Utilisateur2)
                .WithMany()
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}