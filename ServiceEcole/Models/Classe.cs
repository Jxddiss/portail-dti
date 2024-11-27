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
        public UserDTO Professeur { get; set; }
        public List<UserDTO> Students { get; set; }
        public List<AnnonceDTO> Annonces { get; set; }
        public List<RemiseDTO> Remises { get; set; }
        public List<FichierDTO> Documents { get; set; }
    }
}