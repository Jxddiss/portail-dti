using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace PortailTutoratAPI.Models
{
    public class ConversationDTO
    {
        public string Id { get; set; }
        public string? AppointementId { get; set; }
        public IEnumerable<MessageDTO> Messages { get; set; } = Enumerable.Empty<MessageDTO>();
    }
}
