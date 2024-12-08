import MessageInput from '@/components/conversation/chat-input';
import MessageList from '@/components/conversation/chat-list';
import ConversationProfileHeader from '@/components/conversation/chat-profile-header';
import { List } from '@/components/list/list';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useAppointmentUser } from '@/hooks/use-appointments';
import { useSocket } from '@/providers/socket-provider';
import { TAppointment } from '@/types/appointments.types';
import { FC, useEffect } from 'react';
import { useParams } from 'react-router-dom';

type Props = TAppointment;

const AppointementConversation: FC<Props> = ({ id, ...props }) => {
  const { messages, setCurrentAppointmentId } = useSocket();

  useEffect(() => {
    setCurrentAppointmentId(id!);
  }, [id, setCurrentAppointmentId]);

  const { user } = useAppointmentUser({ ...props });

  return (
    <div className="min-h-full h-0 flex-col flex w-full gap-2">
      <ConversationProfileHeader user={user} />
      <List className="w-full m-0 p-0">
        <MessageList className="grow" messages={messages} />
      </List>
      <MessageInput />
    </div>
  );
};

export default AppointementConversation;
