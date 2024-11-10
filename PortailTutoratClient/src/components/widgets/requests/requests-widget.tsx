import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { HorizontalCard } from '@/components/cards/horizontal-card';
import { FakeTutors } from '@/data/fake-users';

const fakeRequestsData = [
  {
    user: FakeTutors.user1,
    subject: {
      course: 'Programmation 1',
      teacher: 'Jean Bousquet',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: FakeTutors.user3,
    subject: {
      course: 'Méthode de conception 1 etc...',
      teacher: 'Othmane Karramat',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: FakeTutors.user2,
    subject: {
      course: 'Jeux vidéos et simulations',
      teacher: 'Dini Ahamada',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: FakeTutors.user1,
    subject: {
      course: 'Programmation 1',
      teacher: 'Dini Ahamada',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: FakeTutors.user4,
    subject: {
      course: 'Programmation 1',
      teacher: 'Keven Chaussé',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: FakeTutors.user3,
    subject: {
      course: 'Programmation 1',
      teacher: 'Dini Ahamada',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: FakeTutors.user4,
    subject: {
      course: 'Programmation 1',
      teacher: 'Jean Bousquet',
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
];

type Props = ComponentProps<typeof Widget>;

const RequestsWidget: FC<Props> = ({ className, ...props }) => {
  const { t } = useTranslation();

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className='flex items-center gap-8'>
        <Typography tag='h3' variant='title'>
          {t('requestsWidget.title', { count: fakeRequestsData.length })}
        </Typography>
      </div>

      <List className='h-52'>
        {fakeRequestsData.map((r, i) => (
          <HorizontalCard
            key={i}
            avatar={r.user.avatar}
            nameLabel={r.user.fullname}
            nameSubLabel={r.user.email}
            courseLabel={r.subject.course}
            courseSubLabel={r.subject.teacher}
          />
        ))}
      </List>
    </Widget>
  );
};

export { RequestsWidget };
