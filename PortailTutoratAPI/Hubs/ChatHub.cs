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

        public override async Task OnConnectedAsync()
        {
            await base.OnConnectedAsync();

            var claims = Context.User.Claims.ToList();
            foreach (var claim in claims)
            {
                Console.WriteLine($"ClaimType: {claim.Type}, ClaimValue: {claim.Value}");
            }

            var currentUserId = Context.UserIdentifier;
            Console.Write(currentUserId);
            var appointements = await _context.Appointments
                .Where(a=>a.Tutor.Id == currentUserId || a.Tutored.Id == currentUserId)
                .ToListAsync();

            foreach (var appointment in appointements)
            {
                await Groups.AddToGroupAsync(Context.ConnectionId, appointment.Id);
            }

        }

        public async Task SendMessage(string message, string appointementId)
        {
            Console.Write("-------------------------------------------------------------- Send message Hit -----------------------------------------------------------");
            if ( string.IsNullOrEmpty(Context.UserIdentifier))
            {
                Console.Write("======================= User Null =====================================================================================================");
                return;
            }

            var user = new User { Id = Context.UserIdentifier };
            _context.Attach(user);

            var userMessage = new Message
            {
                Content = message,
                Datetime = DateTime.Now,
                Sender = user,
                Type = "text",
                AppointmentId = appointementId
            };

            _context.Messages.Add(userMessage);
            await _context.SaveChangesAsync();

            var userDTO = await _usersService.GetUserInfo(Context.UserIdentifier);
            var messageDTO = new MessageDTO
            {
                Id = userMessage.Id,
                Content = userMessage.Content,
                Sender = userDTO,
                Datetime = userMessage.Datetime,
                Type = userMessage.Type,
            };


            await Clients.Group( appointementId ).ReceiveMessage( messageDTO );
        }

        public async Task FetchMessages(string appointementId)
        {
            var messages = await _context.Messages
                .Include( m => m.Sender )
                .Where(m => m.AppointmentId == appointementId).ToListAsync();

            var messagesDtos = new List<MessageDTO>();
            foreach (var message in messages)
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

        public async Task SendTypingStatus(bool status, string appointementId)
        {
            await Clients.Group(appointementId).ReceiveIsTyping(status);
        }

        public async Task Call(string appointementId)
        {
            await Clients.Group(appointementId).OnCall();
        }

        public async Task SendOffer(string offer, string appointementId)
        {
            await Clients.Group(appointementId).ReceiveOffer(offer);
        }

        public async Task SendAnswer(string answer, string appointementId)
        {
            await Clients.Group(appointementId).ReceiveAnswer(answer);
        }

        public async Task SendCandidate(string candidate, string appointementId)
        {
            await Clients.Group(appointementId).ReceiveCandidate(candidate);
        }

        public async Task Disconnect(string appointementId)
        {
            await Clients.Group(appointementId).DisconnectCall();
        }
    }
}
