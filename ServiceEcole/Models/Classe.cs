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
        public string ProfesseurId { get; set; }
        public string Groupe { get; set; }
        public List<string> StudentIds { get; set; } = new List<string>();
        public List<AnnonceDTO> Annonces { get; set; } = new List<AnnonceDTO>();
        public List<RemiseDTO> Remises { get; set; } = new List<RemiseDTO>();
        public List<FichierDTO> Documents { get; set; } = new List<FichierDTO>();
    }
}