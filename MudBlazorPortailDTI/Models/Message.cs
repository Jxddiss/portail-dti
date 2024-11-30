using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace MudBlazorPortailDTI.Models;

[PrimaryKey(propertyName: "Id")]
public class Message
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    
    [Required]
    public string Content { get; set; }

    [Required]
    public DateTime DateSent { get; set; }

    [Required]
    public string UserId { get; set; }

    [Required]
    public string ConversationId { get; set; }
}