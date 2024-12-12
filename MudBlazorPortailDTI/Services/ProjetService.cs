using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;
using Microsoft.Extensions.Hosting;

namespace MudBlazorPortailDTI.Services
{
    public class ProjetService
    {
        private readonly ApplicationDbContext _context;
        private readonly IWebHostEnvironment env;
        
        public ProjetService(ApplicationDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            this.env = env;
        }
        
        public async Task<List<Projet>> GetProjetsAsync()
        {
            return await _context.Projets.ToListAsync();
        }
        
        public async Task<Projet> GetProjetByIdAsync(string id)
        {
            return (await _context.Projets.FirstOrDefaultAsync(p => p.Id == id))!;
        }
        
        public Task<Projet?> GetProjetById(string id)
        {
            return _context.Projets.FirstOrDefaultAsync(p => p.Id == id);
        }
        
        public async Task<Projet> CreateProjetAsync(Projet projet)
        {
            _context.Projets.Add(projet); 
            await _context.SaveChangesAsync(); 
            return projet;                  
        }
        
        public async Task<Projet> UpdateProjetAsync(Projet projet)
        {
            _context.Projets.Update(projet); 
            await _context.SaveChangesAsync(); 
            return projet;                  
        }
        
        public async Task DeleteProjetAsync(string id)
        {
            var projet = await GetProjetByIdAsync(id);
            _context.Projets.Remove(projet);
            await _context.SaveChangesAsync();
        }
        
        public async Task<Projet> GetProjetByTitleAsync(string title)
        {
            return (await _context.Projets.FirstOrDefaultAsync(p => p.Title == title))!;
        }
        
        public async Task<List<Projet>> GetProjetsByAdminAsync(string adminId)
        {
            return await _context.Projets.Where(p => p.AdminId == adminId).ToListAsync();
        }
        
        public async Task DeleteProjetWithRelatedDataAsync(string id)
        {
            var projet = await GetProjetByIdAsync(id);
            if (projet != null)
            {
                // Delete related files
                foreach (var fichier in projet.Fichiers)
                {
                    // Assuming files are stored in a directory
                    var filePath = Path.Combine(env.WebRootPath, "uploads", fichier.Url);
                    if (File.Exists(filePath))
                    {
                        File.Delete(filePath);
                    }
                }

                // Delete related tasks
                _context.Taches.RemoveRange(projet.Taches);

                // Delete related conversations
                var conversations = await _context.Conversations.Where(c => c.ProjetId == id).ToListAsync();
                _context.Conversations.RemoveRange(conversations);

                // Delete the project
                _context.Projets.Remove(projet);
                await _context.SaveChangesAsync();
            }
        }
    }
}