using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;
using static System.Formats.Asn1.AsnWriter;

namespace MudBlazorPortailDTI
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

            await SeedDTIUsers();
            await SeedEvents();
        }

        public async Task SeedDTIUsers()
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
                    context.Users.Add(new DTIUser { Id = id, AuthServerId = authServerId });
                    await context.SaveChangesAsync();
                }
            }
        }

        public async Task SeedEvents()
        {
            /*
             GameJam
https://images.squarespace-cdn.com/content/v1/64ad6c9d3741186ab54a7bde/7212892f-1fc5-4f5f-b3ae-ad1d7c8bd22c/game+jam+2024_1280x720.png
GameJam 2024 - Codez pour gagner !

Plongez dans une aventure créative de 48 heures où votre imagination n'aura pas de limites ! Le GameJam 2024 est l’occasion idéale pour les étudiants passionnés de jeux vidéo et de programmation de concevoir un jeu unique en équipe. Que vous soyez débutant ou expert, vous pourrez partager vos idées, collaborer avec des pairs talentueux et relever des défis excitants. Prix en argent et récompenses pour les meilleurs jeux. Inscrivez-vous avant le 15 janvier !

Information
https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMErqQiPTqmMTgTV-IYlijP6_O7MZyp5gGtw&s
Conférence sur l’intelligence artificielle au quotidien

Découvrez comment l’IA transforme notre monde lors d'une conférence captivante animée par un expert du domaine. Apprenez comment cette technologie influence notre quotidien et explorez les possibilités pour l'avenir, de la médecine aux jeux vidéo. Questions et réponses en fin de session.

Hackathon
https://edison365.com/?seraph_accel_gci=wp-content%2Fuploads%2F2022%2F03%2FHow-do-hackathons-work-1024x576.png&n=4KfUhxpi4uNZ9Lci8eTREQ
Hackathon Éco-Technologique 2024

Le défi : créer une solution technologique pour un problème environnemental. Durant 36 heures, étudiants et professionnels s’associeront pour concevoir des prototypes innovants. Thèmes : gestion des déchets, énergies renouvelables et biodiversité. Faites une différence, tout en perfectionnant vos compétences !

Activité
https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi1k6vR7YjBKylpOqRIXuk9iVEjlTfxy4x-Q&s
Soirée cinéma rétro au Cégep

Prenez une pause et venez redécouvrir des classiques du cinéma des années 80 et 90. Popcorn gratuit, ambiance décontractée et discussions animées après la projection. Amenez vos amis pour une soirée inoubliable !

Rencontre
https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7eSJ8Jb3AEnwQw4jd3toBDZJSMi1_LV-3Bww2cRN9OnnWT00DyCobq0GvA_Gu3hLC90w&usqp=CAU
Rencontre avec un entrepreneur à succès

Venez rencontrer Alex Dupuis, fondateur de StartupGo, une entreprise technologique québécoise qui cartonne. Il partagera son parcours, ses défis et ses conseils pour se lancer dans le monde des affaires. Parfait pour les aspirants entrepreneurs !


Avertissement
https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvTZKUHEWacuP6rik9dQaS1n-akYq9FKq0RQ&s
Suspension temporaire de l’accès à la bibliothèque

En raison de travaux de rénovation, la bibliothèque sera fermée du 18 au 22 décembre inclusivement. Nous vous encourageons à emprunter vos documents avant cette date. Nous nous excusons pour les inconvénients et vous remercions de votre compréhension.
             */
            await using var scope = _serviceProvider.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

            context.Database.EnsureCreated();

            var event1 = new Evenement()
            {
                Titre = "GameJam 2024 - Codez pour gagner !",
                UrlImage =
                    "https://images.squarespace-cdn.com/content/v1/64ad6c9d3741186ab54a7bde/7212892f-1fc5-4f5f-b3ae-ad1d7c8bd22c/game+jam+2024_1280x720.png",
                Description =
                "Plongez dans une aventure créative de 48 heures où votre imagination n'aura pas de limites ! Le GameJam 2024 est l’occasion idéale pour les étudiants passionnés de jeux vidéo et de programmation de concevoir un jeu unique en équipe. Que vous soyez débutant ou expert, vous pourrez partager vos idées, collaborer avec des pairs talentueux et relever des défis excitants. Prix en argent et récompenses pour les meilleurs jeux. Inscrivez-vous avant le 15 janvier !",
                Tags = new List<string>() { "GameJam" },
                Date = DateTime.Now,
                Auteur = context.Users.First()
            };

            var event2 = new Evenement()
            {
                Titre = "Conférence sur l’intelligence artificielle au quotidien",
                UrlImage =
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMErqQiPTqmMTgTV-IYlijP6_O7MZyp5gGtw",
                Description =
                    "Découvrez comment l’IA transforme notre monde lors d'une conférence captivante animée par un expert du domaine. Apprenez comment cette technologie influence notre quotidien et explorez les possibilités pour l'avenir, de la médecine aux jeux vidéo. Questions et réponses en fin de session.",
                Tags = new List<string>() { "Information" },
                Date = DateTime.Now,
                Auteur = context.Users.First()
            };
            
            var event3 = new Evenement()
            {
                Titre = "Hackathon Éco-Technologique 2024",
                UrlImage =
                    "https://edison365.com/?seraph_accel_gci=wp-content%2Fuploads%2F2022%2F03%2FHow-do-hackathons-work-1024x576.png&n=4KfUhxpi4uNZ9Lci8eTREQ",
                Description =
                    "Le défi : créer une solution technologique pour un problème environnemental. Durant 36 heures, étudiants et professionnels s’associeront pour concevoir des prototypes innovants. Thèmes : gestion des déchets, énergies renouvelables et biodiversité. Faites une différence, tout en perfectionnant vos compétences !",
                Tags = new List<string>() { "Hackathon" },
                Date = DateTime.Now,
                Auteur = context.Users.First()
            };
            
            var event4 = new Evenement()
            {
                Titre = "Soirée cinéma rétro au Cégep",
                UrlImage =
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi1k6vR7YjBKylpOqRIXuk9iVEjlTfxy4x-Q&s",
                Description =
                    "Prenez une pause et venez redécouvrir des classiques du cinéma des années 80 et 90. Popcorn gratuit, ambiance décontractée et discussions animées après la projection. Amenez vos amis pour une soirée inoubliable !",
                Tags = new List<string>() { "Activité" },
                Date = DateTime.Now,
                Auteur = context.Users.First()
            };
            
            var event5 = new Evenement()
            {
                Titre = "Rencontre avec un entrepreneur à succès",
                UrlImage =
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7eSJ8Jb3AEnwQw4jd3toBDZJSMi1_LV-3Bww2cRN9OnnWT00DyCobq0GvA_Gu3hLC90w&usqp=CAU",
                Description =
                    "Venez rencontrer Alex Dupuis, fondateur de StartupGo, une entreprise technologique québécoise qui cartonne. Il partagera son parcours, ses défis et ses conseils pour se lancer dans le monde des affaires. Parfait pour les aspirants entrepreneurs !",
                Tags = new List<string>() { "Rencontre" },
                Date = DateTime.Now,
                Auteur = context.Users.First()
            };

            var event6 = new Evenement()
            {
                Titre = "Suspension temporaire de l’accès à la bibliothèque",
                UrlImage =
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvTZKUHEWacuP6rik9dQaS1n-akYq9FKq0RQ&s",
                Description =
                    "En raison de travaux de rénovation, la bibliothèque sera fermée du 18 au 22 décembre inclusivement. Nous vous encourageons à emprunter vos documents avant cette date. Nous nous excusons pour les inconvénients et vous remercions de votre compréhension.",
                Tags = new List<string>() { "Avertissement" },
                Date = DateTime.Now,
                Auteur = context.Users.First()
            };
            
            context.Evenements.AddRange(event1, event2, event3, event4, event5, event6);
            await context.SaveChangesAsync();


        }
        public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    }
}
