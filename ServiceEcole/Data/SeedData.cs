using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using ServiceEcole.Models;
using System;
using System.Linq;
using System.Collections.Generic;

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
                            ProfesseurId = "1",
                            Groupe = "1",
                            StudentIds = new List<string> { "1", "2" }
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
                            ProfesseurId = "2",
                            Groupe = "2",
                            StudentIds = new List<string> { "3", "4" }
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
                            ProfesseurId = "3",
                            Groupe = "3",
                            StudentIds = new List<string> { "5", "6" }
                        }
                    }
                };

                context.Cours.AddRange(cours1, cours2, cours3);
                context.SaveChanges();
            }
        }
    }
}