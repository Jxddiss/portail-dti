using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MudBlazorPortailDTI.Models;

public class PublicationEtudiant
{
    [Key]
    public int Id { get; set; }

    [Required(ErrorMessage = "Le titre est requis.")]
    public string Titre { get; set; }

    [Required(ErrorMessage = "La description est requise.")]
    public string Description { get; set; }

    [Required(ErrorMessage = "L'URL de l'image est requise.")]
    public string ImageUrl { get; set; }

    [Required(ErrorMessage = "Le lien vidéo est requis.")]
    public string LienVideo { get; set; }

    [Required(ErrorMessage = "Les membres sont requis.")]
    public List<string> Membres { get; set; }

    [Required(ErrorMessage = "La date de publication est requise.")]
    public DateTime DatePublication { get; set; }

    [Required(ErrorMessage = "L'utilisateur est requis.")]
    public DTIUser Utilisateur { get; set; }

    public List<Commentaire> Commentaires { get; set; } = new List<Commentaire>();
}