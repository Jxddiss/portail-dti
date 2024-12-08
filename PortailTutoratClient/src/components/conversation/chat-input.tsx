import { Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { useState } from 'react';
import { useSocket } from '@/providers/socket-provider';

const MessageInput = () => {
  const { sendMessage } = useSocket();
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    console.log('message', message);
    sendMessage(message);
    setMessage('');
  };

  return (
    <div className=" relative">
      <Textarea
        className="grow resize-none"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button
        className="absolute bottom-2 right-2"
        size={'sm'}
        onClick={handleSendMessage}
      >
        <span>Envoyer</span>
        <Send />
      </Button>
    </div>
  );
};

export default MessageInput;
