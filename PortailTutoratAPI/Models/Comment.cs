using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using SharedClasses;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace PortailTutoratAPI.Models
{

    [Table("Comments")]
    public class Comment
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public string? Id { get; set; }
        public string Content { get; set; }
        public DateTimeOffset? Datetime { get; set; }
        public bool Edited { get; set; }
        [ForeignKey("Appointment")]
        public string AppointmentId { get; set; }
        public User User { get; set; }
    }
}
