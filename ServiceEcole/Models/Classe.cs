using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using SharedClasses;

namespace ServiceEcole.Models
{
    public class Classe
    {
        [Key]
        public string Id { get; set; }
        public string CoursId { get; set; }
        [ForeignKey("CoursId")]
        public Cours Cours { get; set; }
        public User Professeur { get; set; }
        public string Groupe { get; set; }
        public string? Session { get; set; }
        public List<string> StudentIds { get; set; } = new List<string>();
        public List<string> RemiseIds { get; set; } = new List<string>();
    }
}