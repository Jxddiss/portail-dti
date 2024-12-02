import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { TutorsCard } from './tutors-card';
import { FakeTutors } from '@/dao/mock/data/fake-users';
import { useQuery } from 'react-query';
import { useData } from '@/providers/data-provider';

type Props = ComponentProps<typeof Widget>;

const fakeTutorsData = [
  {
    user: FakeTutors.user1,
    subject: {
      course: 'Programmation web et mobile',
    },
    stars: 4,
  },
  {
    user: FakeTutors.user2,
    subject: {
      course: 'Programmation web et mobile',
    },
    stars: 5,
  },
  {
    user: FakeTutors.user3,
    subject: {
      course: 'Portfolio (5 semaines minimum)',
    },
    stars: 2,
  },
  {
    user: FakeTutors.user4,
    subject: {
      course: 'Jeux vidéo et simulations',
    },
    stars: 2,
  },
];

const TutorsWidget: FC<Props> = ({ className, ...props }) => {
  const { userService } = useData();

  const { t } = useTranslation();

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className='flex items-center gap-8 justify-between'>
        <Typography tag='h3' variant='title'>
          {t('tutorsWidget.title')}
        </Typography>

        <Button>
          <Search />
          {t('tutorsWidget.searchButton')}
        </Button>
      </div>

      <List className='h-72'>
        {fakeTutorsData.map((t, i) => (
          <TutorsCard key={i} {...t} />
        ))}
      </List>
    </Widget>
  );
};

export { TutorsWidget };
