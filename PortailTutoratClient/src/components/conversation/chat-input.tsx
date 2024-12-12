import { Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { useState } from 'react';
import { useSocket } from '@/providers/socket-provider';

const MessageInput = () => {
  const { sendMessage } = useSocket();
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (!message.trim()) return;
    console.log('message', message);
    sendMessage(message);
    setMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (message.trim()) {
        handleSendMessage();
      }
    }
  };

  return (
    <div className="relative @container flex items-end gap-2">
      <Textarea
        className="resize-none min-h-0 p-2"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button
        disabled={!message.trim()}
        size={'sm'}
        onClick={handleSendMessage}
      >
        <span className="hidden @md:block">Envoyer</span>
        <Send />
      </Button>
    </div>
  );
};

export default MessageInput;
