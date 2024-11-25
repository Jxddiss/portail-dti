using Microsoft.AspNetCore.SignalR;
using MudBlazorPortailDTI.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MudBlazorPortailDTI.Hubs
{
    public class ChatHub : Hub
    {
        private static List<UserMessage> _messages = new List<UserMessage>();

        public async Task SendMessage(string user, string message)
        {
            var userMessage = new UserMessage
            {
                Username = user,
                Message = message,
                DateSent = DateTime.Now
            };
            _messages.Add(userMessage);
            await Clients.All.SendAsync("ReceiveMessage", user, message);
        }

        public Task<List<UserMessage>> FetchMessages()
        {
            return Task.FromResult(_messages);
        }
    }
}