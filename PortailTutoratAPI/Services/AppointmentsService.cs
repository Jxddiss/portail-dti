using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortailTutoratAPI.Controllers;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Models;
using SharedClasses;

namespace PortailTutoratAPI.Services
{
    public class AppointmentsService
    {
        private readonly ApplicationDbContext _context;
        private UsersService _usersService;
        public AppointmentsService(ApplicationDbContext context, UsersService usersService) {
            _context = context;
            _usersService = usersService;
        }

        public async Task<AppointmentDTO?> GetById(string id)
        {
            var appointment = await _context.Appointments.Where(a => a.Id == id)
                .Include(a => a.Tutor)
                .Include(a => a.Tutored)
                .Include(a => a.Files)
                .FirstOrDefaultAsync();

            if (appointment == null) return null;

                var tutor = await _usersService.GetUserInfo(appointment.Tutor.Id);
                var tutored = await _usersService.GetUserInfo(appointment.Tutored.Id);
                var appointmentPopulated = new AppointmentDTO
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

            return appointmentPopulated;
        }

        public async Task<List<AppointmentDTO>> GetAppointmentsBetweenDates(DateTime startDate, DateTime endDate)
        {
            var appointments =  await _context.Appointments.Where(a => a.Datetime >= startDate && a.Datetime <= endDate)
                .Include(a => a.Tutor)
                .Include(a => a.Tutored)
                .Include(a => a.Files)
                .OrderBy(a => a.Datetime)
                .ToListAsync();

            var appointmentsPopulated = new List<AppointmentDTO>();

            foreach (var appointment in appointments)
            {
                var tutor = await _usersService.GetUserInfo(appointment.Tutor.Id);
                var tutored = await _usersService.GetUserInfo(appointment.Tutored.Id);
                var appointmentPopulated = new AppointmentDTO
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
                appointmentsPopulated.Add(appointmentPopulated);
            }

            return appointmentsPopulated;
        }

        public async Task<Appointment> Create(Appointment appointment)
        {
            _context.Users.Attach(appointment.Tutor);
            _context.Users.Attach(appointment.Tutored);
            var result = await _context.Appointments.AddAsync(appointment);
            await _context.SaveChangesAsync();
            return result.Entity;
        }
    }
}
