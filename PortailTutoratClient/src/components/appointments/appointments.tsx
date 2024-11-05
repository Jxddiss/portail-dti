import { ComponentProps, FC } from 'react';
import { Calendar } from '../ui/calendar';
import { GridItem } from '../grid/grid-item';
import { Typography } from '../ui/typography';
import { useTranslation } from 'react-i18next';
import { ScrollArea } from '../ui/scroll-area';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';
import { AppointmentsCard } from './appointments-card';

type Props = ComponentProps<typeof GridItem>;

const fakeAppointmentsData = [
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Ali',
      lastname: 'Benkarrouch',
    },
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Philippe',
      lastname: 'Lafrance',
    },
    subject: {
      course: 'Methode de conception 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Ali',
      lastname: 'Benkarrouch',
    },
    subject: {
      course: 'Jeux vidéos et simulations',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Nicholson',
      lastname: 'Jacques Rainville',
    },
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Nicholson',
      lastname: 'Jacques Rainville',
    },
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Nicholson',
      lastname: 'Jacques Rainville',
    },
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Nicholson',
      lastname: 'Jacques Rainville',
    },
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Nicholson',
      lastname: 'Jacques Rainville',
    },
    subject: {
      course: 'Programmation 1',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
];

const Appointments: FC<Props> = ({ colSpan = 2, rowSpan = 1 }) => {
  const { t } = useTranslation();

  return (
    <GridItem
      colSpan={colSpan}
      rowSpan={rowSpan}
      className={
        'rounded-2xl shadow-[0_0_15px_5px_hsla(var(--foreground)/0.1)] p-8 h-0 min-h-fit flex flex-col overflow-hidden gap-4'
      }
    >
      <Typography tag='h3'>
        {t('my_appointments')} {`(${fakeAppointmentsData.length})`}
      </Typography>
      <div className='flex gap-4'>
        <Calendar className=' h-72' />
        <ScrollArea className='px-3 mx-[-0.75rem] flex-grow'>
          <div className='h-0 min-h-full gap-2 flex flex-col'>
            {fakeAppointmentsData.map((a) => (
              <AppointmentsCard {...a} />
            ))}
          </div>
        </ScrollArea>
      </div>
      <Button className='w-fit self-end'>
        <Plus />
        {t('my_appointments')}
      </Button>
    </GridItem>
  );
};

export { Appointments };
