import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '../ui/card';
import { Typography } from '../ui/typography';
import { Separator } from '../ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { format } from 'date-fns';
import { ChevronRight } from 'lucide-react';

type Props = {
  user: {
    avatar: string;
    firstname: string;
    lastname: string;
  };
  subject: {
    course: string;
  };
  datetime: Date;
};

const AppointmentsCard: FC<Props> = ({ user, subject, datetime }) => {
  const { t } = useTranslation();

  const name = `${user.firstname} ${user.lastname}`;

  return (
    <Card className='h-14 flex overflow-hidden items-center bg-secondary flex-shrink-0'>
      <span className='min-w-2 h-full bg-primary' />
      <div className='flex flex-grow h-full p-2 items-center gap-4'>
        <div className='flex basis-full items-center gap-2'>
          <Avatar className='h-8 w-8'>
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.firstname}</AvatarFallback>
          </Avatar>
          <div className='flex flex-col gap-1'>
            <Typography className='line-clamp-1 leading-none'>
              {name}
            </Typography>
            <Typography variant='muted' className='leading-none'>
              {t('longDate', { date: datetime })}
            </Typography>
          </div>
        </div>
        <Separator orientation='vertical' />
        <div className='flex flex-col basis-full gap-1'>
          <Typography className=' line-clamp-1 leading-none'>
            {subject.course}
          </Typography>
          <Typography variant='muted' className='leading-none'>
            {format(datetime, "HH'h'mm")}
          </Typography>
        </div>
        <ChevronRight className='min-w-4' />
      </div>
    </Card>
  );
};

export { AppointmentsCard };
