using Amazon.Runtime.Internal.Util;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OpenIddict.Abstractions;
using PortailTutoratAPI.Controllers;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Models;
using SharedClasses;

namespace PortailTutoratAPI.Services
{
    public class AppointmentsService
    {
        private readonly ApplicationDbContext _context;
        private readonly ICurrentUserService _currentUserService;
        private UsersService _usersService;
        public AppointmentsService(ApplicationDbContext context, UsersService usersService, ICurrentUserService currentUserService)
        {
            _context = context;
            _usersService = usersService;
            _currentUserService = currentUserService;
        }

        private async Task<AppointmentDTO> ConvertToDTO(Appointment appointment)
        {
            var tutor = await _usersService.GetUserInfo(appointment.Tutor.Id);
            var tutored = await _usersService.GetUserInfo(appointment.Tutored.Id);
            var appointmentDTO = new AppointmentDTO
            {
                Id = appointment.Id,
                Subject = appointment.Subject,
                Description = appointment.Description,
                Datetime = appointment.Datetime,
                Duration = appointment.Duration,
                Status = appointment.Status,
                Tutor = tutor,
                Tutored = tutored,
                Files = appointment.Files
            };

            return appointmentDTO;
        }

        private async Task<List<AppointmentDTO>> ConvertManyToDTO(List<Appointment> appointments)
        {
            var appointmentsDTO = new List<AppointmentDTO>();

            foreach (var appointment in appointments)
            {
                var appointmentDTO = await ConvertToDTO(appointment);
                appointmentsDTO.Add(appointmentDTO);
            }

            return appointmentsDTO;
        }

        public async Task<AppointmentDTO?> GetById(string id)
        {
            var appointment = await _context.Appointments.Where(a => a.Id == id)
                .Include(a => a.Tutor)
                .Include(a => a.Tutored)
                .Include(a => a.Files)
                .FirstOrDefaultAsync();

            if (appointment == null) return null;

            var appointmentDTO = await ConvertToDTO(appointment);
            return appointmentDTO;
        }

        public async Task<AppointmentDTO?> GetActive()
        {
            var now = DateTimeOffset.Now;
            Console.WriteLine($"--------------------------------------------------------- {now}");
            var appointment = await _context.Appointments.Where(a => a.Datetime <= now && a.Datetime.AddMinutes(a.Duration) >= now)
                .Where(a => a.Tutor.Id == _currentUserService.UserId || a.Tutored.Id == _currentUserService.UserId)
                .Where(a => a.Status == AppointmentStatus.Accepted)
                .Include(a => a.Tutor)
                .Include(a => a.Tutored)
                .Include(a => a.Files)
                .FirstOrDefaultAsync();

            if (appointment == null) return null;

            var appointmentDTO = await ConvertToDTO(appointment);
            return appointmentDTO;
        }

        public async Task<List<AppointmentDTO>> GetAppointments(AppointmentFilterParams filterParams)
        {
            var query = _context.Appointments.AsQueryable();

            if (filterParams.StartDate.HasValue)
            {
                query = query.Where(a => a.Datetime >= filterParams.StartDate.Value);
            }

            if (filterParams.EndDate.HasValue)
            {
                query = query.Where(a => a.Datetime <= filterParams.EndDate.Value);
            }

            if (filterParams.Status.HasValue)
            {
                query = query.Where(a => a.Status == filterParams.Status);
            }

            query = query.Where(a => filterParams.AsTutor ? a.Tutor.Id == _currentUserService.UserId : a.Tutored.Id == _currentUserService.UserId);

            query = query
                .Include(a => a.Tutor)
                .Include(a => a.Tutored)
                .Include(a => a.Files)
                .OrderBy(a => a.Datetime);

            var appointments = await query.ToListAsync();

            var appointmentsDTO = await ConvertManyToDTO(appointments);
            return appointmentsDTO;
        }

        public async Task<Appointment> Create(Appointment appointment)
        {
            _context.Users.Attach(appointment.Tutor);
            _context.Users.Attach(appointment.Tutored);
            var result = await _context.Appointments.AddAsync(appointment);
            await _context.SaveChangesAsync();
            return result.Entity;
        }

        public async Task<AppointmentDTO> PatchAppointment(string id, AppointmentPatchParams patchParams)
        {
            var appointment = await _context.Appointments.Include(a => a.Tutor)
                .Include(a => a.Tutored)
                .Include(a => a.Files).FirstOrDefaultAsync(a => a.Id == id);

            if (appointment == null)
            {
                return null;
            }

            if (!string.IsNullOrEmpty(patchParams.Subject))
            {
                appointment.Subject = patchParams.Subject;
            }

            if (!string.IsNullOrEmpty(patchParams.Description)) { 
                appointment.Description = patchParams.Description;
            }

            if (patchParams.Datetime.HasValue)
            {
                appointment.Datetime = patchParams.Datetime.Value;
            }

            if (patchParams.Status.HasValue)
            {
                appointment.Status = patchParams.Status.Value;
            }

            if (patchParams.Duration.HasValue)
            {
                appointment.Duration = patchParams.Duration.Value;
            }

            await _context.SaveChangesAsync();

            var appointmentDTO = await ConvertToDTO(appointment);
            return appointmentDTO;
        }
    }
}
