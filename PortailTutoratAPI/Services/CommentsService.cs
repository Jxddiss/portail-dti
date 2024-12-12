using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OpenIddict.Abstractions;
using PortailTutoratAPI.Controllers;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Models;
using SharedClasses;
using SharedClasses.SharedServices;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace PortailTutoratAPI.Services
{
    public class CommentsService
    {
        private readonly ApplicationDbContext _context;
        private readonly ICurrentUserService _currentUserService;
        private UsersService _usersService;
        public CommentsService(ApplicationDbContext context, UsersService usersService, ICurrentUserService currentUserService, MinioService minioService)
        {
            _context = context;
            _usersService = usersService;
            _currentUserService = currentUserService;
        }

        private async Task<CommentDTO> ConvertToDTO(Comment comment)
        {
            var user = await _usersService.GetUserInfo(comment.User.Id);
            var commentDTO = new CommentDTO
            {
                Id = comment.Id,
                 Content = comment.Content,
                 Datetime = comment.Datetime,
                 Edited = comment.Edited,
                 AppointmentId = comment.AppointmentId,
                 User = user
    };

            return commentDTO;
        }

        private async Task<List<CommentDTO>> ConvertManyToDTO(List<Comment> comments)
        {
            var commentsDTO = new List<CommentDTO>();

            foreach (var comment in comments)
            {
                var commentDTO = await ConvertToDTO(comment);
                commentsDTO.Add(commentDTO);
            }

            return commentsDTO;
        }

        public async Task<List<CommentDTO>> GetCommentsFromAppointmentId(string id)
        {
            var comments = await _context.Comments.Where(c => c.AppointmentId == id).Include(c => c.User).OrderByDescending(c => c.Datetime).ToListAsync();

            var commentsDTO = await ConvertManyToDTO(comments);

            return commentsDTO;
        }

        public async Task<Comment> CreateComment(Comment comment)
        {
            if (_currentUserService.UserId != comment.User.Id)
            {
                return null;
            }

            _context.Users.Attach(comment.User);
            comment.Datetime = DateTimeOffset.Now;
            comment.Edited = false;
            var result = await _context.Comments.AddAsync(comment);
            await _context.SaveChangesAsync();
            return result.Entity;
        }

        public async Task<Comment> UpdateComment(Comment comment)
        {
            if (_currentUserService.UserId != comment.User.Id)
            {
                return null;
            }

            _context.Users.Attach(comment.User);
            comment.Edited = true;
            var result = _context.Comments.Update(comment);
            await _context.SaveChangesAsync();
            return result.Entity;
        }

        public async Task<Comment> Delete(string id)
        {
            var comment = await _context.Comments.Where(c => c.Id == id).Include(c => c.User).FirstOrDefaultAsync();

            if (_currentUserService.UserId != comment.User.Id)
            {
                return null;
            }

            var result = _context.Comments.Remove(comment);
            await _context.SaveChangesAsync();
            return result.Entity;
        }
    }
}
