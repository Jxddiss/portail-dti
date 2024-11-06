import { ComponentProps, FC } from 'react';
import { Widget } from '../../grid/widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { TutorsCard } from './tutors-card';

type Props = ComponentProps<typeof Widget>;

const fakeTutorsData = [
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Nicholson',
      lastname: 'Rainville Jacques',
    },
    subject: {
      course: 'Programmation web et mobile',
    },
    stars: 4,
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Ali',
      lastname: 'Benkarrouch',
    },
    subject: {
      course: 'Programmation web et mobile',
    },
    stars: 5,
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Teddy',
      lastname: 'Cabrel Ekeu Mbouatchi',
    },
    subject: {
      course: 'Portfolio (5 semaines minimum)',
    },
    stars: 2,
  },
  {
    user: {
      avatar: '/profile_picture.svg',
      firstname: 'Philippe',
      lastname: 'Lafrance',
    },
    subject: {
      course: 'Jeux vidéo et simulations',
    },
    stars: 2,
  },
];

const TutorsWidget: FC<Props> = ({ className, ...props }) => {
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
