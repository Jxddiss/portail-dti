using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MudBlazorPortailDTI.Models;

public class PublicationEtudiant
{
    [Key]
    public int Id { get; set; }
    public string Titre { get; set; }
    public string Description { get; set; }
    public string ImageUrl { get; set; }
    public string LienVideo { get; set; }
    public List<string> Membres { get; set; }
    public DateTime DatePublication { get; set; }
    public List<Commentaire> Commentaires { get; set; } = new List<Commentaire>();
}