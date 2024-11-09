import { ComponentProps, FC } from 'react';
import { Calendar } from '../../ui/calendar';
import { Widget } from '../widget';
import { Typography } from '../../typography/typography';
import { useTranslation } from 'react-i18next';
import { Button } from '../../ui/button';
import { Plus } from 'lucide-react';
import { AppointmentsCard } from './appointments-card';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Tutors } from '@/data/fake-data';

const fakeAppointmentsData = [
  {
    user: Tutors.user1,
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user3,
    subject: {
      course: 'Méthode de conception 1 etc...',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user2,
    subject: {
      course: 'Jeux vidéos et simulations',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user1,
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user4,
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user3,
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user4,
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: Tutors.user2,
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
];

type Props = ComponentProps<typeof Widget> & {
  showVertical?: boolean;
};

const AppointmentsWidget: FC<Props> = ({
  className,
  showVertical = false,
  ...props
}) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant='box'
      className={cn('flex flex-col gap-4 @container', className)}
      {...props}
    >
      <div className='flex justify-between flex-wrap gap-2'>
        <Typography tag='h3' variant='title'>
          {t('appointmentsWidget.title', {
            count: fakeAppointmentsData.length,
          })}
        </Typography>
        <Button className='@sm:w-fit w-full'>
          <Plus />
          {t('appointmentsWidget.button')}
        </Button>
      </div>

      <div
        className={cn(
          'flex-col flex gap-4 @2xl:gap-8 items-center justify-center h-full @2xl:flex-row'
        )}
      >
        <Calendar className='@2xl:h-80' />
        <List
          className={cn('min-h-0 h-full max-h-64 @2xl:h-0 @2xl:min-h-full')}
        >
          {fakeAppointmentsData.map((a, i) => (
            <AppointmentsCard key={i} {...a} />
          ))}
        </List>
      </div>
    </Widget>
  );
};

export { AppointmentsWidget };
