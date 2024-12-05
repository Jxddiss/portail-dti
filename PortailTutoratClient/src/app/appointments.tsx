import { AppointmentPreview } from '@/components/appointments/appointment-preview';
import { DatePicker } from '@/components/date-picker/date-picker';
import { Typography } from '@/components/typography/typography';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';
import { startOfDay } from 'date-fns';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const AppointmentsPage = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [status, setStatus] = useState<AppointmentStatus>(
    AppointmentStatus.Accepted
  );

  const { t } = useTranslation();

  const { data: appointment } = useGetAppointments({
    startDate: startOfDay(date),
    status: status,
  });

  const handleDateChange = (date: Date | undefined) => {
    if (!date) return;

    setDate(date);
  };

  const handleStatusChange = (value: 'accepted' | 'refused' | 'pending') => {
    switch (value) {
      case 'accepted':
        setStatus(AppointmentStatus.Accepted);
        break;
      case 'refused':
        setStatus(AppointmentStatus.Refused);
        break;
      case 'pending':
        setStatus(AppointmentStatus.Pending);
        break;
      default:
        setStatus(AppointmentStatus.Accepted);
        break;
    }
  };

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center gap-4'>
        <div className='space-y-1'>
          <Typography variant='muted' size='small'>
            {t('appointments.dateSelectLabel')}
          </Typography>
          <DatePicker date={date} onDateChanged={handleDateChange} />
        </div>

        <div className='space-y-1'>
          <Typography variant='muted' size='small'>
            {t('appointments.statusLabel')}
          </Typography>
          <ToggleGroup
            type='single'
            onValueChange={handleStatusChange}
            defaultValue='accepted'
            className='w-fit border rounded-lg gap-0 overflow-hidden'
          >
            <ToggleGroupItem value={'accepted'} className='rounded-none w-24'>
              {t('appointment.statusAccepted')}
            </ToggleGroupItem>
            <ToggleGroupItem value={'pending'} className='rounded-none w-24'>
              {t('appointment.statusPending')}
            </ToggleGroupItem>
            <ToggleGroupItem value={'refused'} className='rounded-none w-24'>
              {t('appointment.statusRefused')}
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      <div className='flex flex-wrap gap-4'>
        {appointment.map((a) => (
          <AppointmentPreview key={a.id} {...a} />
        ))}
      </div>
    </div>
  );
};

export default AppointmentsPage;
