import { TUser } from '@/types/auth.types';
import { FC } from 'react';
import { Card } from '../ui/card';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Phone, Video } from 'lucide-react';
import { useSocket } from '@/providers/socket-provider';

type Props = {
  user: TUser;
};

const ConversationProfileHeader: FC<Props> = ({ user }) => {
  const { call, setIsCalling, isOnCall } = useSocket();

  const handleBtnClick = async () => {
    await call();
    setIsCalling(true);
  };

  return (
    <Card className="flex flex-wrap items-center justify-between p-3 gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage
            className="h-full aspect-square"
            src={user.avatar}
            alt={user.prénom}
          />
        </Avatar>
        <div>
          <h1 className="text-xl font-bold">
            {user.prénom} {user.nom}
          </h1>
          <h2 className="text-lg font-normal">{user.email}</h2>
        </div>
      </div>
      {!isOnCall && (
        <Button className="" onClick={handleBtnClick}>
          <Phone />
          Appeler
        </Button>
      )}
    </Card>
  );
};

export default ConversationProfileHeader;
