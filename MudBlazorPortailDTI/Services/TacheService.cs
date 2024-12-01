using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
    public class TacheService
    {
        private readonly ApplicationDbContext _context;
        
        public TacheService(ApplicationDbContext context)
        {
            _context = context;
        }
        
        public async Task<List<Tache>> GetTachesAsync()
        {
            return await _context.Taches
                .ToListAsync();
        }
        
        public async Task<List<Tache>> GetTachesByProjetAsync(Projet projet)
        {
            return await _context.Taches
                .Where(tache => tache.ProjetId == projet.Id)
                .ToListAsync();
        }
        
        public async Task<Tache> GetTacheByIdAsync(string id)
        {
            return await _context.Taches
                .FirstOrDefaultAsync(tache => tache.Id == id);
        }
        
        public async Task<Tache> CreateTacheAsync(Tache tache)
        {
            _context.Taches.Add(tache); 
            await _context.SaveChangesAsync(); 
            return tache;                  
        }
        
        public async Task<Tache> UpdateTacheAsync(Tache tache)
        {
            _context.Taches.Update(tache); 
            await _context.SaveChangesAsync(); 
            return tache;                  
        }
        
        public async Task DeleteTacheAsync(string id)
        {
            var tache = await GetTacheByIdAsync(id);
            _context.Taches.Remove(tache);
            await _context.SaveChangesAsync();
        }
    }
}

