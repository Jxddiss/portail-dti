using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
    public class Evenement
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required(ErrorMessage = "L'auteur est requis.")]
        public DTIUser? Auteur { get; set; }

        [Required(ErrorMessage = "Le titre est requis.")]
        [StringLength(100, ErrorMessage = "Le titre ne peut pas dépasser 100 caractères.")]
        public string? Titre { get; set; }

        [Required(ErrorMessage = "La description est requise.")]
        public string? Description { get; set; }

        [Required(ErrorMessage = "L'URL de l'image est requise.")]
        public string? UrlImage { get; set; }

        public List<string> Tags { get; set; } = new List<string>();

        [Required(ErrorMessage = "La date est requise.")]
        public DateTime Date { get; set; } = DateTime.Now;
    }
}