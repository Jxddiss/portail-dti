using PortailTutoratAPI.Models;

namespace PortailTutoratAPI.Hubs
{
    public interface IChatHub
    {
        Task ReceiveMessage(MessageDTO message, string appointmentId);
        Task ReceiveMessageList(List<MessageDTO> messageList, string appointmentId);
        Task ReceiveIsTyping(bool isTyping, string appointmentId);
        Task OnCall(string appointmentId);
        Task ReceiveOffer(string offer, string appointmentId);
        Task ReceiveAnswer(string answer, string appointmentId);
        Task ReceiveCandidate(string candidate, string appointmentId);
        Task DisconnectCall(string appointmentId);
    }
}
