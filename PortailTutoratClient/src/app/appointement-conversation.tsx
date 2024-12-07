import MessageInput from '@/components/conversation/chat-input';
import MessageList from '@/components/conversation/chat-list';
import ConversationProfileHeader from '@/components/conversation/chat-profile-header';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useAppointmentUser } from '@/hooks/use-appointments';
import { TMessage } from '@/types/appointments.types';
import { useParams } from 'react-router-dom';

const AppointementConversation = () => {
  const { id } = useParams();
  const { data: appointement } = useGetAppointmentById(id ?? '-1');

  if (!appointement) return;
  const { user } = useAppointmentUser({ ...appointement });

  const chatMessages: TMessage[] = [];

  for (let i = 0; i < 5; i++) {
    chatMessages.push({
      id: `${i}`,
      content: 'Hello',
      sender: i % 2 === 0 ? appointement.tutored : appointement.tutor,
      datetime: new Date(),
      type: 'text',
    });
  }

  return (
    <div className="flex-col flex h-full w-full">
      <ConversationProfileHeader user={user} />
      <MessageList className="grow" messages={chatMessages} />
      <MessageInput />
    </div>
  );
};

export default AppointementConversation;
