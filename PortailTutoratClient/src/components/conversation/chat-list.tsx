import { TMessage } from '@/types/appointments.types';
import { FC, useEffect } from 'react';
import ChatMessage from './message';
import { cn } from '@/lib/utils';

type Props = {
  className?: string;
  messages: TMessage[];
};

const MessageList: FC<Props> = ({ className, messages }) => {
  return (
    <div
      className={cn('flex flex-col gap-4 p-4 w-full overflow-auto', className)}
    >
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  );
};

export default MessageList;
