using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MudBlazorPortailDTI.Models;

public class Commentaire
{
    [Key]
    public int Id { get; set; }
    public string UtilisateurId { get; set; }
    public string Message { get; set; }
    public DateTime DatePublication { get; set; }
    public int PublicationEtudiantId { get; set; }
    [ForeignKey("PublicationEtudiantId")]
    public PublicationEtudiant PublicationEtudiant { get; set; }
}