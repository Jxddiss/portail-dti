import { ComponentProps, FC } from 'react';
import { Widget } from '../../grid/widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';

type Props = ComponentProps<typeof Widget>;

const fakeTutorsData = [
  {
    user: {
      avatar: '/profile-picture.svg',
      firstname: 'Ali',
      lastname: 'Benkarrouch',
    },
  },
  {
    user: {
      avatar: '/profile-picture.svg',
      firstname: 'Ali',
      lastname: 'Benkarrouch',
    },
  },
];

const TutorsWidget: FC<Props> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <Widget className={cn('p-8 flex flex-col gap-4', className)}>
      <Typography tag='h3' variant='title'>
        {t('tutorsWidget.title')}
      </Typography>
      <List className='h-72'>
        {fakeTutorsData.map((t, i) => (
          <div key={i}>
            {t.user.firstname} {t.user.lastname}
          </div>
        ))}
      </List>
    </Widget>
  );
};

export { TutorsWidget };
