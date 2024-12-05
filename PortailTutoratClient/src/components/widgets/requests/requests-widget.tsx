import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { HorizontalCard } from '@/components/cards/horizontal-card';
import {
  useGetAppointments,
  usePatchAppointment,
} from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';
import { Button } from '@/components/ui/button';
import { CheckCircle2, X } from 'lucide-react';
import { TAppointment } from '@/types/appointments.types';

type Props = ComponentProps<typeof Widget>;

const RequestsWidget: FC<Props> = ({ className, ...props }) => {
  const { data: appointments } = useGetAppointments({
    status: AppointmentStatus.Pending,
    asTutor: true,
  });

  const patchAppointment = usePatchAppointment();

  const { t } = useTranslation();

  const onAccept = (appointment: TAppointment) => {
    patchAppointment.mutate({
      id: appointment.id!,
      patchParams: { status: AppointmentStatus.Accepted },
    });
  };

  const onRefuse = (appointment: TAppointment) => {
    patchAppointment.mutate({
      id: appointment.id!,
      patchParams: { status: AppointmentStatus.Refused },
    });
  };

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className='flex items-center gap-8'>
        <Typography tag='h3' variant='title'>
          {t('requestsWidget.title', { count: appointments.length })}
        </Typography>
      </div>

      <List className='h-52'>
        {appointments.map((a, i) => (
          <div>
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
            <Button size={'smIcon'} onClick={() => onAccept(a)}>
              <CheckCircle2 />
            </Button>
            <Button size={'smIcon'} onClick={() => onRefuse(a)}>
              <X />
            </Button>
          </div>
        ))}
      </List>
    </Widget>
  );
};

export { RequestsWidget };
