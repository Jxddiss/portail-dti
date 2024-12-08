using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace PortailTutoratAPI.Models
{

    [Table("Messages")]
    public class Message
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public string Id { get; set; }
        public string? Content { get; set; }
        [Required]
        public User Sender {  get; set; }
        [Required]
        public DateTimeOffset Datetime { get; set; }
        [Required]
        public string? Type { get; set; }
        [ForeignKey("Conversation")]
        public string ConversationId { get; set; }

    }
}
