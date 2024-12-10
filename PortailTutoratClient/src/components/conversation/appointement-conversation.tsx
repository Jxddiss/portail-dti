import MessageInput from '@/components/conversation/chat-input';
import MessageList from '@/components/conversation/chat-list';
import ConversationProfileHeader from '@/components/conversation/chat-profile-header';
import { List } from '@/components/list/list';
import { useAppointmentUser } from '@/hooks/use-appointments';
import { useSocket } from '@/providers/socket-provider';
import { TAppointment } from '@/types/appointments.types';
import { FC, useEffect, useRef, useState } from 'react';
import VideoChat from './video-chat';
import AcceptCallDialog from './accept-call';

type Props = TAppointment;

const AppointementConversation: FC<Props> = ({ id, ...props }) => {
  const {
    messages,
    setCurrentAppointmentId,
    offerCall,
    callReceived,
    setCallReceived,
    isCalling,
    callEnded,
    hangUp,
  } = useSocket();
  const [callAccepted, setCallAccepted] = useState(false);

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
    <>
      <div className="flex w-full h-full gap-2 relative">
        {(callAccepted || isCalling) && !callEnded && <VideoChat />}
        <div className="min-h-full h-0 flex-col grow flex gap-2 transition-all">
          <ConversationProfileHeader user={user} />
          <List className="m-0 p-0">
            <MessageList messages={messages} />
            <div ref={bottomRef} />
          </List>
          <MessageInput />
        </div>
      </div>
      {callReceived && (
        <AcceptCallDialog
          onAccept={() => {
            offerCall();
            setCallAccepted(true);
            setCallReceived(false);
          }}
          onDecline={() => {
            hangUp();
            setCallReceived(false);
          }}
        />
      )}
    </>
  );
};

export default AppointementConversation;
