using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
	[PrimaryKey(propertyName: "Id")]
	public class Tutoriel
	{
		public string Id = Guid.NewGuid().ToString();
        [Required]
        public string Titre { get; set; }
		public string PreviewUrl { get; set; } = "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F000%2F692%2F274%2Fnon_2x%2Fabstract-design-of-technology-and-network-vector.jpg&f=1&nofb=1&ipt=1abda3cefca37ce8e84a1470764857c6b4fe2ef81a9fb84314a1cd5eab59ca02&ipo=images";
        [Required]
        public string Description { get; set; }
        [Required]
        public string Contenu { get; set; }
		[Required]
		public DTIUser Auteur { get; set; }
		public DateTimeOffset DateDePublication { get; set; }
		public List<Fichier> Ressources { get; set; } = new List<Fichier>();
	}
}
