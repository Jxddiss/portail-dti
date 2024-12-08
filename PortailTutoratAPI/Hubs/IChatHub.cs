using PortailTutoratAPI.Models;

namespace PortailTutoratAPI.Hubs
{
    public interface IChatHub
    {
        Task ReceiveMessage(MessageDTO message);
        Task ReceiveMessageList(List<MessageDTO> messageList);
        Task ReceiveIsTyping(bool isTyping);
        Task OnCall();
        Task ReceiveOffer(string offer);
        Task ReceiveAnswer(string answer);
        Task ReceiveCandidate(string candidate);
        Task DisconnectCall();
    }
}
