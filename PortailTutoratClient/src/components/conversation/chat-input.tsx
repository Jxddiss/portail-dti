import { Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';

const MessageInput = () => {
  return (
    <div className=" relative">
      <Textarea className="grow resize-none" />
      <Button className="absolute bottom-2 right-2" size={'sm'}>
        <span>Envoyer</span>
        <Send />
      </Button>
    </div>
  );
};

export default MessageInput;
