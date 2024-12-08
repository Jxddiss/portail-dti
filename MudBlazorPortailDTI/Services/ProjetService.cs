using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
    public class ProjetService
    {
        private readonly ApplicationDbContext _context;
        
        public ProjetService(ApplicationDbContext context)
        {
            _context = context;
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
    }
}