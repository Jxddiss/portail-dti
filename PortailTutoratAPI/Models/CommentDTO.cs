using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using SharedClasses;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace PortailTutoratAPI.Models
{

    public class CommentDTO
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public string? Id { get; set; }
        public string Content { get; set; }
        public DateTimeOffset? Datetime { get; set; }
        public bool Edited { get; set; }
        public string AppointmentId { get; set; }
        public UserDTO User { get; set; }
    }
}
