import MessageInput from '@/components/conversation/chat-input';
import MessageList from '@/components/conversation/chat-list';
import ConversationProfileHeader from '@/components/conversation/chat-profile-header';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useAppointmentUser } from '@/hooks/use-appointments';
import { useSocket } from '@/providers/socket-provider';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const AppointementConversation = () => {
  const { id } = useParams();
  const { data: appointement } = useGetAppointmentById(id ?? '-1');
  const { messages, setCurrentAppointmentId } = useSocket();

  useEffect(() => {
    setCurrentAppointmentId('d0f4e7e4-c761-4c78-a99f-8531a730fb30');
  }, [id, setCurrentAppointmentId]);

  if (!appointement) return;
  const { user } = useAppointmentUser({ ...appointement });

  return (
    <div className="min-h-full overflow-auto h-0">
      <div className="flex-col flex h-full w-full ">
        <ConversationProfileHeader user={user} />
        <MessageList className="grow" messages={messages} />
        <MessageInput />
      </div>
    </div>
  );
};

export default AppointementConversation;
