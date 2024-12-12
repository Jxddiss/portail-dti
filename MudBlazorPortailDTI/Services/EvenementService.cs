using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
    public class EvenementService
    {
        private readonly ApplicationDbContext _context;

        public EvenementService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<Evenement>> GetEvenementsAsync()
        {
            return await _context.Evenements
                .OrderByDescending(e => e.Date)
                .ToListAsync();
        }
        
        public async Task<Evenement> GetEvenementByIdAsync(string id)
        {
            return (await _context.Evenements.Include(e => e.Auteur).FirstOrDefaultAsync(e => e.Id == id))!;
        }

        public async Task<Evenement> CreateEvenementAsync(Evenement evenement)
        {
            _context.Evenements.Add(evenement); 
            await _context.SaveChangesAsync(); 
            return evenement;                  
        }
    }
}