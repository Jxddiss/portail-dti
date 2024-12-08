using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using SharedClasses;

namespace PortailTutoratAPI.Models
{
    public class MessageDTO
    {
        public string Id { get; set; }
        public string? Content { get; set; }
        public UserDTO? sender { get; set; }
        public DateTimeOffset Datetime { get; set; }
        public string? Type { get; set; }
    }
}
