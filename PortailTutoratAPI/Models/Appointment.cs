using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using SharedClasses;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace PortailTutoratAPI.Models
{
    public enum AppointmentStatus {
        Pending,
        Accepted,
        Refused
    }

    [Table("Appointments")]
    public class Appointment
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public string? Id { get; set; }
        public string Subject { get; set; }
        public string? Description { get; set; }
        public DateTimeOffset Datetime { get; set; }
        public int Duration { get; set; }
        public AppointmentStatus Status { get; set; }
        public User? Tutor { get; set; }
        public User? Tutored { get; set; }
        public List<TutoratFile> Files { get; set; } = new List<TutoratFile>();
    }
}
