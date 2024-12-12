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
import { cn } from '@/lib/utils';
import { Dot, MessageSquare, MessageSquareOff } from 'lucide-react';
import { Button } from '../ui/button';

type Props = TAppointment;

const AppointementConversation: FC<Props> = ({ id, ...props }) => {
  const {
    messages,
    setCurrentAppointmentId,
    offerCall,
    callReceived,
    setCallReceived,
    isOnCall,
    hangUp,
  } = useSocket();
  const [showNotification, setShowNotification] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentAppointmentId(id!);
  }, [id]);

  useEffect(() => {
    if (
      !isChatOpen &&
      window.getComputedStyle(chatRef.current!).display === 'none'
    )
      setShowNotification(true);

    bottomRef.current?.scrollIntoView();
  }, [messages]);

  useEffect(() => {
    if (isChatOpen) {
      bottomRef.current?.scrollIntoView();
      setShowNotification(false);
    }
  }, [isChatOpen]);

  const { user } = useAppointmentUser({ ...props });

  return (
    <>
      <div className="h-full @container">
        {isOnCall && (
          <div
            className={cn(
              'absolute top-[4.5rem] md:top-[5rem] right-4 block @7xl:hidden'
            )}
          >
            <Button
              variant={'outline'}
              onClick={() => setIsChatOpen((prev) => !prev)}
            >
              {!isChatOpen ? <MessageSquare /> : <MessageSquareOff />}
            </Button>
            {showNotification && (
              <div className="absolute top-[-1.4rem] right-[-1.4rem] text-red-500 pointer-events-none">
                <Dot size={50} />
              </div>
            )}
          </div>
        )}
        <div className="flex h-full gap-2 relative items-center @container">
          {isOnCall && <VideoChat />}
          <div
            ref={chatRef}
            className={cn(
              'min-h-full w-full h-0 flex flex-col gap-2 transition-transform',
              isOnCall &&
                'absolute z-20 bg-background border rounded-lg drop-shadow-md w-full @xl:max-w-md p-2 right-0',
              isOnCall &&
                '@7xl:!translate-x-0 @7xl:bg-transparent @7xl:p-0 @7xl:h-0 @7xl:flex @7xl:static @7xl:w-1/3 @7xl:max-w-md @7xl:border-none',
              isOnCall && !isChatOpen && 'hidden'
            )}
          >
            <ConversationProfileHeader user={user} />
            <List className={'m-0 p-0 w-full'}>
              <MessageList messages={messages} />
              <div ref={bottomRef} />
            </List>
            <MessageInput />
          </div>
        </div>
      </div>

      {callReceived && (
        <AcceptCallDialog
          onAccept={() => {
            offerCall();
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
