using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace PortailTutoratAPI.Models
{
    [Table("Conversations")]
    public class Conversation
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public string Id {  get; set; }

        [Required]
        [ForeignKey("Appointements")]
        public string? AppointementId { get; set; }

        public IEnumerable<Message> Messages { get; set; } = Enumerable.Empty<Message>();
    }
}
