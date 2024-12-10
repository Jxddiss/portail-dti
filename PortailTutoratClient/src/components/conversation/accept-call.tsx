import { FC, useEffect, useRef } from 'react';
import { Button } from '../ui/button';
import { PhoneIncoming, PhoneOffIcon } from 'lucide-react';
import { Card } from '../ui/card';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

type Props = {
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
};

const AcceptCallDialog: FC<Props> = ({ onAccept, onDecline, className }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    dialogRef.current?.showModal();
    return () => {
      console.log('unmounting');
    };
  }, []);

  const handleBtnClick = (cb?: () => void) => {
    dialogRef.current?.close();
    if (cb) cb();
  };

  return (
    <dialog
      ref={dialogRef}
      className={cn(
        ' gap-4  backdrop:backdrop-blur-md h-96 w-96 bg-transparent animate-bounceInOut',
        className
      )}
    >
      <Card className="w-full h-full flex flex-col items-center justify-around">
        <h1 className="text-2xl font-bold">
          {t('conversation.videoCallConfirmation')}
        </h1>
        <div className="flex gap-12">
          <Button
            className="bg-green-600 text-white font-bold text-9xl rounded-full [&_svg]:size-auto size-20"
            onClick={() => handleBtnClick(onAccept)}
          >
            <PhoneOffIcon />
          </Button>
          <Button
            className="bg-red-600 text-white font-bold text-9xl rounded-full [&_svg]:size-auto size-20"
            onClick={() => handleBtnClick(onDecline)}
          >
            <PhoneIncoming />
          </Button>
        </div>
      </Card>
    </dialog>
  );
};

export default AcceptCallDialog;
