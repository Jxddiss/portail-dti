using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OpenIddict.Abstractions;
using PortailTutoratAPI.Controllers;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Models;
using SharedClasses;

namespace PortailTutoratAPI.Services
{
    public class FilesService
    {
        private readonly ApplicationDbContext _context;
        private readonly ICurrentUserService _currentUserService;
        private UsersService _usersService;
        public FilesService(ApplicationDbContext context, UsersService usersService, ICurrentUserService currentUserService)
        {
            _context = context;
            _usersService = usersService;
            _currentUserService = currentUserService;
        }

        public async Task<List<TutoratFile>> GetFilesFromAppointmentId(string id)
        {
            var files = await _context.Files.Where(f => f.AppointmentId == id).ToListAsync();

            return files;
        }

        public async Task<Appointment> CreateMany(List<TutoratFile> files)
        {
            return null;
        }

        public async Task<AppointmentDTO> Delete(string id)
        {
            return null;
        }
    }
}
