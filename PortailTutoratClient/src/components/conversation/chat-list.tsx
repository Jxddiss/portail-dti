import { TMessage } from '@/types/appointments.types';
import { FC } from 'react';
import ChatMessage from './message';
import { cn } from '@/lib/utils';

type Props = {
  messages: TMessage[];
  className?: string;
};

const MessageList: FC<Props> = ({ messages, className }) => {
  return (
    <div className={cn('flex flex-col gap-4 p-4 w-full', className)}>
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  );
};

export default MessageList;
