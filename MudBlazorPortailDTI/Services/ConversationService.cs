using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace MudBlazorPortailDTI.Services
{
    public class ConversationService
    {
        private readonly ApplicationDbContext _context;

        public ConversationService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<Conversation>> GetConversationsByUserIdAsync(string userId)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == userId);
            var oneOnOneConversations = await _context.Conversations
                .Include(c => c.Utilisateur1)
                .Include(c => c.Utilisateur2)
                .Include(c => c.Messages)
                .Where(c => (c.Utilisateur1.Id == user.Id || c.Utilisateur2.Id == user.Id) && c.ProjetId == null)
                .ToListAsync();

            var userProjects = _context.Projets
                .AsEnumerable()
                .Where(p => p.MembresId.Contains(userId))
                .ToList();

            var projectConversations = _context.Conversations
                .Include(c => c.Messages)
                .AsEnumerable()
                .Where(c => c.ProjetId != null && userProjects.Any(p => p.Id == c.ProjetId))
                .ToList();

            return oneOnOneConversations.Concat(projectConversations).ToList();
        }

        public async Task<Conversation> GetConversationByIdAsync(string id)
        {
            return await _context.Conversations
                .Include(c => c.Utilisateur1)
                .Include(c => c.Utilisateur2)
                .Include(c => c.Messages)
                .FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<Conversation> CreateConversationAsync(Conversation conversation)
        {
            if (conversation.IsGroupConversation)
            {
                var project = await _context.Projets.FirstOrDefaultAsync(p => p.Id == conversation.ProjetId);
                if (project != null)
                {
                    conversation.Membres = project.MembresId;
                }
            }
            _context.Conversations.Add(conversation);
            await _context.SaveChangesAsync();
            return conversation;
        }

        public async Task<Conversation> UpdateConversationAsync(Conversation conversation)
        {
            _context.Conversations.Update(conversation);
            await _context.SaveChangesAsync();
            return conversation;
        }

        public async Task DeleteConversationAsync(string id)
        {
            var conversation = await GetConversationByIdAsync(id);
            _context.Conversations.Remove(conversation);
            await _context.SaveChangesAsync();
        }

        public async Task<List<Message>> GetMessagesByConversationIdAsync(string conversationId)
        {
            return await _context.Messages
                .Where(m => m.ConversationId == conversationId)
                .ToListAsync();
        }

        public async Task<Message> CreateMessageAsync(Message message)
        {
            _context.Messages.Add(message);
            await _context.SaveChangesAsync();
            return message;
        }

        public async Task<Message> UpdateMessageAsync(Message message)
        {
            _context.Messages.Update(message);
            await _context.SaveChangesAsync();
            return message;
        }

        public async Task DeleteMessageAsync(string id)
        {
            var message = await _context.Messages.FindAsync(id);
            _context.Messages.Remove(message);
            await _context.SaveChangesAsync();
        }

        public async Task<Conversation> GetOrCreateConversationAsync(string userId1, string userId2)
        {
            var conversation = await _context.Conversations
                .Include(c => c.Messages)
                .FirstOrDefaultAsync(c => 
                    (c.Utilisateur1.AuthServerId == userId1 && c.Utilisateur2.AuthServerId == userId2) ||
                    (c.Utilisateur1.AuthServerId == userId2 && c.Utilisateur2.AuthServerId == userId1));

            if (conversation == null)
            {
                var user1 = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == userId1);
                var user2 = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == userId2);

                conversation = new Conversation
                {
                    Utilisateur1 = user1,
                    Utilisateur2 = user2
                };

                _context.Conversations.Add(conversation);
                await _context.SaveChangesAsync();
            }

            return conversation;
        }
    }
}