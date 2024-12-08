using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Models;
using PortailTutoratAPI.Services;
using System.Reflection;
using System;

namespace PortailTutoratAPI.Hubs
{
    public class ChatHub : Hub<IChatHub>
    {
        private readonly ApplicationDbContext _context;
        private readonly UsersService _usersService;

        public ChatHub(ApplicationDbContext context, UsersService usersService)
        {
            _context = context;
            _usersService = usersService;
        }

        public override Task OnConnectedAsync()
        {
            return base.OnConnectedAsync();
        }

        public async Task SendMessage(string message, string conversationId)
        {
            if ( String.IsNullOrEmpty(Context.UserIdentifier))
            {
                return;
            }

            var userMessage = new Message
            {
                Content = message,
                Datetime = DateTime.Now,
                Sender = { Id = Context.UserIdentifier },
                Type = "text",
                ConversationId = conversationId
            };

            _context.Messages.Add(userMessage);
            await _context.SaveChangesAsync();

            var conversation = await _context.Conversations
                .Where(c => c.Id == conversationId)
                .FirstOrDefaultAsync();

            if (conversation == null || string.IsNullOrEmpty(conversation.AppointementId))
            {
                throw new Exception("Conversation or associated appointment not found.");
            }

            var userDTO = await _usersService.GetUserInfo(Context.UserIdentifier);
            var messageDTO = new MessageDTO
            {
                Id = userMessage.Id,
                Content = userMessage.Content,
                Sender = userDTO,
                Datetime = userMessage.Datetime,
                Type = userMessage.Type,
            };


            await Clients.Group( conversationId ).ReceiveMessage( messageDTO );
        }

        public async Task FetchMessages(string conversationId)
        {
            var conversation = await _context.Conversations.Include(c => c.Messages)
                .FirstAsync(c=> c.Id == conversationId);

            var messagesDtos = new List<MessageDTO>();
            foreach (var message in conversation.Messages)
            {
                var userDTO = await _usersService.GetUserInfo(message.Sender.Id);
                messagesDtos.Add(new MessageDTO
                {
                    Id = message.Id,
                    Content = message.Content,
                    Sender = userDTO,
                    Datetime = message.Datetime,
                    Type = message.Type,
                });
            }

            await Clients.Caller.ReceiveMessageList( messagesDtos );
        }

        public async Task SendTypingStatus(bool status, string conversationId)
        {
            await Clients.Group(conversationId).ReceiveIsTyping(status);
        }

        public async Task Call(string conversationId)
        {
            await Clients.Group(conversationId).OnCall();
        }

        public async Task SendOffer(string offer, string conversationId)
        {
            await Clients.Group(conversationId).ReceiveOffer(offer);
        }

        public async Task SendAnswer(string answer, string conversationId)
        {
            await Clients.Group(conversationId).ReceiveAnswer(answer);
        }

        public async Task SendCandidate(string candidate, string conversationId)
        {
            await Clients.Group(conversationId).ReceiveCandidate(candidate);
        }

        public async Task Disconnect(string conversationId)
        {
            await Clients.Group(conversationId).DisconnectCall();
        }
    }
}
