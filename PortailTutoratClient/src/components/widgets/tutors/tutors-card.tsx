import { Typography } from '@/components/typography/typography';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Star } from 'lucide-react';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  user: {
    avatar: string;
    firstname: string;
    lastname: string;
  };
  subject: {
    course: string;
  };
  stars: number;
};

const TutorsCard: FC<Props> = ({ user, subject, stars, ...props }) => {
  const { t } = useTranslation();

  const name = `${user.firstname} ${user.lastname}`;
  console.log(user.avatar);

  return (
    <>
      <div
        className='flex overflow-hidden items-center flex-shrink-0 gap-2 py-2'
        {...props}
      >
        <Avatar className='h-16 w-16'>
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.firstname}</AvatarFallback>
        </Avatar>
        <div className='flex flex-col gap-0.5'>
          <Typography variant='bodyBold' className='line-clamp-1 leading-none'>
            {name}
          </Typography>
          <Typography className=' line-clamp-1 leading-none'>
            {t('tutorsWidget.tutorInfo', { course: subject.course })}
          </Typography>
          <div className='flex'>
            {Array.from(Array(stars), (i) => {
              return <Star key={i} fill='#FFC507' strokeWidth={0} />;
            })}
            {Array.from(Array(5 - stars), (i) => {
              return <Star key={stars + i} strokeWidth={0.2} />;
            })}
          </div>
        </div>
      </div>
      <Separator className='last-of-type:hidden' />
    </>
  );
};

export { TutorsCard };
