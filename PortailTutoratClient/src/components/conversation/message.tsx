import { FC } from 'react';
import { Avatar, AvatarImage } from '../ui/avatar';
import { useAuthentication } from '../auth/use-authentication';
import { TMessage } from '@/types/appointments.types';
import Linkify from 'react-linkify';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

type Props = {
  message: TMessage;
};

const ChatMessage: FC<Props> = ({ message }) => {
  const { user } = useAuthentication();
  const isMe = message.sender.id === user?.id;
  let className = 'flex gap-4 p-4 rounded-lg';
  let messageClassName = 'flex flex-col gap-2';

  if (isMe) {
    className += ' flex-row-reverse self-end justify-end bg-message-secondary';
    messageClassName += 'items-end';
  } else {
    className += ' flex-row bg-message-primary';
  }

  const linkDecorator = (href: string, text: string, key: number) => {
    return (
      <Link
        to={href}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={' text-chart-2 break-all hover:underline'}
      >
        {href}
      </Link>
    );
  };

  return (
    <div className={cn('w-fit max-w-[85%]', className)}>
      <Avatar className="h-12 w-12">
        <AvatarImage
          className="h-full aspect-square"
          src={message.sender.avatar}
          alt={message.sender.prénom}
        />
      </Avatar>
      <div className="flex flex-col gap-2 w-fit max-w-[calc(100%-4rem)]">
        <h1 className="font-bold">
          {message.sender.prénom} {message.sender.nom}
        </h1>
        <p
          className={cn(
            messageClassName,
            ' whitespace-pre-wrap flex break-words'
          )}
        >
          <Linkify componentDecorator={linkDecorator}>
            {message.content}
          </Linkify>
        </p>
      </div>
    </div>
  );
};

export default ChatMessage;
