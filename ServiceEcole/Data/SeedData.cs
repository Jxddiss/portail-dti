using Microsoft.EntityFrameworkCore;
using ServiceEcole.Models;
using SharedClasses;

namespace ServiceEcole.Data
{
    public static class SeedData
    {
        public static void Initialize(IServiceProvider serviceProvider)
        {
            using (var context = new ApplicationDbContext(
                serviceProvider.GetRequiredService<DbContextOptions<ApplicationDbContext>>()))
            {
                if (context.Cours.Any())
                {
                    return;
                }

                var cours1 = new Cours
                {
                    Id = Guid.NewGuid().ToString(),
                    Title = "Applications natives 3",
                    CourseCode = "420-G55-RO",
                    Classes = new List<Classe>
                    {
                        new Classe
                        {
                            Id = Guid.NewGuid().ToString(),
                            Professeur = new UserDTO { Id = Guid.NewGuid().ToString(), Nom = "LaFrance", Prénom = "Patrick", Avatar = "default.png", Email = "patrick.lafrance@example.com", UserName = "patrick.lafrance" }
                        }
                    }
                };

                var cours2 = new Cours
                {
                    Id = Guid.NewGuid().ToString(),
                    Title = "Applications de jeux ou simulations",
                    CourseCode = "420-G56-RO",
                    Classes = new List<Classe>
                    {
                        new Classe
                        {
                            Id = Guid.NewGuid().ToString(),
                            Professeur = new UserDTO { Id = Guid.NewGuid().ToString(), Nom = "Anoual", Prénom = "Hinde", Avatar = "default.png", Email = "hinde.anoual@example.com", UserName = "hinde.anoual" }
                        }
                    }
                };

                var cours3 = new Cours
                {
                    Id = Guid.NewGuid().ToString(),
                    Title = "Services d'échange de données",
                    CourseCode = "420-G66-RO",
                    Classes = new List<Classe>
                    {
                        new Classe
                        {
                            Id = Guid.NewGuid().ToString(),
                            Professeur = new UserDTO { Id = Guid.NewGuid().ToString(), Nom = "Burns", Prénom = "Anne-Marie", Avatar = "default.png", Email = "anne-marie.burns@example.com", UserName = "anne-marie.burns" }
                        }
                    }
                };

                context.Cours.AddRange(cours1, cours2, cours3);
                context.SaveChanges();
            }
        }
    }
}