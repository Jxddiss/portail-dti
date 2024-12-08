using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OpenIddict.Abstractions;
using PortailTutoratAPI.Controllers;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Models;
using SharedClasses;
using SharedClasses.SharedServices;

namespace PortailTutoratAPI.Services
{
    public class FilesService
    {
        private readonly ApplicationDbContext _context;
        private readonly ICurrentUserService _currentUserService;
        private readonly MinioService _minioService;
        private UsersService _usersService;
        public FilesService(ApplicationDbContext context, UsersService usersService, ICurrentUserService currentUserService, MinioService minioService)
        {
            _context = context;
            _usersService = usersService;
            _currentUserService = currentUserService;
            _minioService = minioService;
        }

        public async Task<List<TutoratFile>> GetFilesFromAppointmentId(string id)
        {
            var files = await _context.Files.Where(f => f.AppointmentId == id).ToListAsync();

            return files;
        }

        public async Task<List<TutoratFile>> CreateManyForAppointment(string appointmentId, List<IFormFile> files)
        {
            var uploadedFiles = new List<TutoratFile>();

            foreach (var file in files)
            {
                var guid = Guid.NewGuid();
                var fileSource = await _minioService.UploadFileAsync("tutorat", guid.ToString(), file.OpenReadStream(), file.FileName);

                var uploadFile = new TutoratFile
                {
                    AppointmentId = appointmentId,
                    Date = DateTime.Now,
                    Name = file.FileName,
                    Src = fileSource
                };

                await _context.Files.AddAsync(uploadFile);
                uploadedFiles.Add(uploadFile);
            }

            await _context.SaveChangesAsync();
            return uploadedFiles;
        }

        public async Task<AppointmentDTO> Delete(string id)
        {
            return null;
        }
    }
}
