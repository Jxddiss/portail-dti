import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { TutorsCard } from './tutors-card';
import { useGetUsersByRole } from '@/dao/hooks/use-users';
import { Role } from '@/enums/roles';

type Props = ComponentProps<typeof Widget>;

const TutorsWidget: FC<Props> = ({ className, ...props }) => {
  const { data } = useGetUsersByRole(Role.Tutor);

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
        {data?.map((t, i) => {
          const tutor = {
            user: t,
            subject: { course: 'Informatique' },
            stars: 5,
          };
          return <TutorsCard key={i} {...tutor} />;
        })}
      </List>
    </Widget>
  );
};

export { TutorsWidget };
