import { TUser } from '@/types/auth.types';
import { Typography } from '@/components/typography/typography';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Star } from 'lucide-react';
import { FC, Fragment } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  user: TUser;
  subject: {
    course: string;
  };
  stars: number;
};

const TutorsCard: FC<Props> = ({ user, subject, stars, ...props }) => {
  const { t } = useTranslation();

  return (
    <Fragment {...props}>
      <div
        className='flex overflow-hidden items-center flex-shrink-0 gap-2 py-2'
        {...props}
      >
        <Avatar className='h-16 w-16'>
          <AvatarImage src={user.avatar} />
          <AvatarFallback>
            {user.prénom} {user.nom}
          </AvatarFallback>
        </Avatar>
        <div className='flex flex-col gap-0.5'>
          <Typography variant='bodyBold' className='line-clamp-1 leading-none'>
            {user.prénom} {user.nom}
          </Typography>
          <Typography className=' line-clamp-1 leading-tight'>
            {t('tutorsWidget.tutorInfo', { course: subject.course })}
          </Typography>
          <div className='flex h-4'>
            {Array.from(Array(stars), (_, i) => {
              return (
                <Star
                  key={i}
                  fill='#FFC507'
                  strokeWidth={0}
                  className=' w-4 h-4'
                />
              );
            })}
            {Array.from(Array(5 - stars), (_, i) => {
              return (
                <Star key={stars + i} strokeWidth={0.25} className=' w-4 h-4' />
              );
            })}
          </div>
        </div>
      </div>
      <Separator className='last-of-type:hidden' />
    </Fragment>
  );
};

export { TutorsCard };
