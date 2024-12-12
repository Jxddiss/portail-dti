using Microsoft.EntityFrameworkCore;
using ServiceEcole.Data;
using ServiceEcole.Models;

namespace ServiceEcole
{
    public class Worker : IHostedService
    {
        private readonly IServiceProvider _serviceProvider;

        public Worker(IServiceProvider serviceProvider)
            => _serviceProvider = serviceProvider;

        public async Task StartAsync(CancellationToken cancellationToken)
        {
            await using var scope = _serviceProvider.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            await context.Database.EnsureCreatedAsync();
            await SeedUsers();
            await SeedCours();
        }

        public async Task SeedUsers()
        {
            await using var scope = _serviceProvider.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

            var defaultUsers = new List<(string Id, string AuthServerId)>
            {
                ("d3f1c36e-0b75-4f54-901e-cf239ba877e7", "d3f1c36e-0b75-4f54-901e-cf239ba877e7"),
                ("3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29", "3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29"),
                ("5c4afbdc-147a-4d48-87f3-2bf5b0dc9829", "5c4afbdc-147a-4d48-87f3-2bf5b0dc9829"),
                ("8f3e59c1-6672-42e6-a9fd-2c9ef3f58251", "8f3e59c1-6672-42e6-a9fd-2c9ef3f58251"),
                ("ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4", "ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4"),
                ("b913ccf7-3d94-4f94-b3b2-8e928f5c66df", "b913ccf7-3d94-4f94-b3b2-8e928f5c66df"),
                ("d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4", "d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4"),
                ("e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9", "e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9"),
                ("fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc", "fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc"),
                ("b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc", "b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc"),
                ("ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef", "ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef"),
                ("ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb", "ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb"),
                ("c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29", "c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29"),

                ("da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8", "da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8"),
                ("ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7", "ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7"),
                ("af9c47db-267c-4efb-b7fc-5ebfb6a6eac5", "af9c47db-267c-4efb-b7fc-5ebfb6a6eac5"),
                ("c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3", "c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3"),
                ("9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4", "9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4"),
                ("5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec", "5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec"),
            };

            foreach (var (id, authServerId) in defaultUsers)
            {
                var user = await context.Users.FirstOrDefaultAsync(u => u.Id == id);
                if (user == null)
                {
                    context.Users.Add(new User { Id = id, AuthServerId = authServerId });
                    await context.SaveChangesAsync();
                }
            }
        }

        public async Task SeedCours()
        {
            await using var scope = _serviceProvider.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

            context.Database.EnsureCreated();

            if (context.Cours.Any())
            {
                return;
                /*
                foreach (var cours in context.Cours)
                {
                    context.Cours.Remove(cours);
                }
                context.SaveChanges();
                */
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
                            Professeur = context.Users.FirstOrDefault(u => u.AuthServerId == "da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8"),
                            Groupe = "1",
                            Session = "Hiver 2024",
                            RemiseIds = new List<string>(),
                            StudentIds = new List<string>()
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
                            Professeur = context.Users.FirstOrDefault(u => u.AuthServerId == "ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7"),
                            Groupe = "2",
                            Session = "Automne 2024",
                            RemiseIds = new List<string>(),
                            StudentIds = new List<string>()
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
                            Professeur = context.Users.FirstOrDefault(u => u.AuthServerId == "af9c47db-267c-4efb-b7fc-5ebfb6a6eac5"),
                            Groupe = "3",
                            Session = "Hiver 2025",
                            RemiseIds = new List<string>(),
                            StudentIds = new List<string>()
                        }
                    }
            };
            
            var cours4 = new Cours
            {
                Id = Guid.NewGuid().ToString(),
                Title = "Évaluation de composants logiciels et matériels",
                CourseCode = "420-G43-RO ",
                Classes = new List<Classe>
                {
                    new Classe
                    {
                        Id = Guid.NewGuid().ToString(),
                        Professeur = context.Users.FirstOrDefault(u =>
                            u.AuthServerId == "c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3"),
                        Groupe = "4",
                        Session = "Automne 2024",
                        RemiseIds = new List<string>(),
                        StudentIds = new List<string>()
                    }
                }
            };
            
            var cours5 = new Cours
            {
                Id = Guid.NewGuid().ToString(),
                Title = "Sécurité informatique pour logiciels",
                CourseCode = "420-G54-RO",
                Classes = new List<Classe>
                {
                    new Classe
                    {
                        Id = Guid.NewGuid().ToString(),
                        Professeur = context.Users.FirstOrDefault(u =>
                            u.AuthServerId == "9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4"),
                        Groupe = "5",
                        Session = "Hiver 2025",
                        RemiseIds = new List<string>(),
                        StudentIds = new List<string>()
                    }
                }
            };
            
            var cours6 = new Cours
            {
                Id = Guid.NewGuid().ToString(),
                Title = "Applications Web 3",
                CourseCode = "420-G63-RO",
                Classes = new List<Classe>
                {
                    new Classe
                    {
                        Id = Guid.NewGuid().ToString(),
                        Professeur = context.Users.FirstOrDefault(u =>
                            u.AuthServerId == "5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec"),
                        Groupe = "6",
                        Session = "Automne 2024",
                        RemiseIds = new List<string>(),
                        StudentIds = new List<string>()
                    }
                }
            };
            
            var cours7 = new Cours
            {
                Id = Guid.NewGuid().ToString(),
                Title = "Objets connectés",
                CourseCode = "420-G74-RO",
                Classes = new List<Classe>
                {
                    new Classe
                    {
                        Id = Guid.NewGuid().ToString(),
                        Professeur = context.Users.FirstOrDefault(u =>
                            u.AuthServerId == "5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec"),
                        Groupe = "7",
                        Session = "Hiver 2025",
                        RemiseIds = new List<string>(),
                        StudentIds = new List<string>()
                    }
                }
            };
            
            var cours8 = new Cours
            {
                Id = Guid.NewGuid().ToString(),
                Title = "Soutien informatique logiciel",
                CourseCode = "420-G34-RO",
                Classes = new List<Classe>
                {
                    new Classe
                    {
                        Id = Guid.NewGuid().ToString(),
                        Professeur = context.Users.FirstOrDefault(u =>
                            u.AuthServerId == "5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec"),
                        Groupe = "8",
                        Session = "Hiver 2025",
                        RemiseIds = new List<string>(),
                        StudentIds = new List<string>()
                    }
                }
            };
            
            var cours9 = new Cours
            {
                Id = Guid.NewGuid().ToString(),
                Title = "Psychologie et communication professionnelle",
                CourseCode = "350-143-RO",
                Classes = new List<Classe>
                {
                    new Classe
                    {
                        Id = Guid.NewGuid().ToString(),
                        Professeur = context.Users.FirstOrDefault(u =>
                            u.AuthServerId == "5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec"),
                        Groupe = "9",
                        Session = "Hiver 2025",
                        RemiseIds = new List<string>(),
                        StudentIds = new List<string>()
                    }
                }
            };

            context.Cours.AddRange(cours1, cours2, cours3, cours4, cours5, cours6, cours7, cours8, cours9);
            await context.SaveChangesAsync();
        }

        public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    }
}
