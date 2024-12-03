import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { HorizontalCard } from '@/components/cards/horizontal-card';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';

type Props = ComponentProps<typeof Widget>;

const RequestsWidget: FC<Props> = ({ className, ...props }) => {
  const { data: appointments } = useGetAppointments({
    status: AppointmentStatus.Pending,
    asTutor: true,
  });

  const { t } = useTranslation();

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className='flex items-center gap-8'>
        <Typography tag='h3' variant='title'>
          {t('requestsWidget.title', { count: appointments.length })}
        </Typography>
      </div>

      <List className='h-52'>
        {appointments.map((a, i) => (
          <HorizontalCard
            key={i}
            avatar={a.tutored.avatar}
            nameLabel={`${a.tutored.prénom} ${a.tutored.nom}`}
            nameSubLabel={a.tutored.email}
            courseLabel={a.subject}
            courseSubLabel={t('appointmentsWidget.date', {
              date: new Date(a.datetime),
            })}
          />
        ))}
      </List>
    </Widget>
  );
};

export { RequestsWidget };
