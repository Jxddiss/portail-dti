namespace MudBlazorPortailDTI.Models
{
    public class Remise
    {
        public string Id { get; set; }
        public string ClasseId { get; set; }
        public string Titre { get; set; }
        public string Description { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }
        public List<Fichier> Fichiers { get; set; } = new List<Fichier>();
        public string TypeRemise { get; set; }
    }
}