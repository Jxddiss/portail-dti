import MessageInput from '@/components/conversation/chat-input';
import MessageList from '@/components/conversation/chat-list';
import ConversationProfileHeader from '@/components/conversation/chat-profile-header';
import { List } from '@/components/list/list';
import { useAppointmentUser } from '@/hooks/use-appointments';
import { useSocket } from '@/providers/socket-provider';
import { TAppointment } from '@/types/appointments.types';
import { FC, useEffect, useRef, useState } from 'react';
import VideoChat from './video-chat';

type Props = TAppointment;

const AppointementConversation: FC<Props> = ({ id, ...props }) => {
  const { messages, setCurrentAppointmentId } = useSocket();
  const [onCall, setOnCall] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log('setting current appointment id', id);
    setCurrentAppointmentId(id!);
  }, [id, setCurrentAppointmentId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, [messages]);

  const { user } = useAppointmentUser({ ...props });

  return (
    <div>
      <VideoChat onCall={onCall} currentAppointmentId={id!} />
      <div className="min-h-full h-0 flex-col flex gap-2">
        <ConversationProfileHeader user={user} onCall={() => setOnCall(true)} />
        <List className="m-0 p-0">
          <MessageList messages={messages} />
          <div ref={bottomRef} />
        </List>
        <MessageInput />
      </div>
    </div>
  );
};

export default AppointementConversation;
