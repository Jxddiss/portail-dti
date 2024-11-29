using Microsoft.AspNetCore.SignalR;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using MudBlazor;

namespace MudBlazorPortailDTI.Hubs
{
    public class ChatHub : Hub
    {
        private readonly ApplicationDbContext _context;

        public ChatHub(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task SendMessage(string user, string message, string conversationId)
        {
            var userMessage = new Message
            {
                Content = message,
                DateSent = DateTime.Now,
                UserId = user,
                ConversationId = conversationId
            };

            _context.Messages.Add(userMessage);
            await _context.SaveChangesAsync();

            await Clients.All.SendAsync("ReceiveMessage", user, message, conversationId);
        }

        public async Task<List<Message>> FetchMessages(string conversationId)
        {
            return await _context.Messages
                .Where(m => m.ConversationId == conversationId)
                .OrderByDescending(m => m.DateSent)
                .ToListAsync();
        }
    }
}