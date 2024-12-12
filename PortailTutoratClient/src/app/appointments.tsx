import { AppointmentsList } from '@/components/appointments/appointments-list';
import { NavigateButton } from '@/components/button/navigate-button';
import { DatePicker } from '@/components/date-picker/date-picker';
import { absoluteRoutes } from '@/components/router/routes.data';
import { Typography } from '@/components/typography/typography';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { AppointmentStatus } from '@/enums/appointments';
import { cn } from '@/lib/utils';
import { startOfDay } from 'date-fns';
import { Plus } from 'lucide-react';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { DateParam, StringParam, useQueryParam } from 'use-query-params';

type TAppointmentStatusLabel = {
  status: AppointmentStatus;
  label: string;
  styles?: string;
};

type Props = {
  asTutor?: boolean;
};

const AppointmentsPage: FC<Props> = ({ asTutor = false }) => {
  const [date, setDate] = useQueryParam('date', DateParam);
  const [status, setStatus] = useQueryParam('status', StringParam);
  const { t } = useTranslation();

  const AppointmentStatusLabels: Record<string, TAppointmentStatusLabel> = {
    accepted: {
      status: AppointmentStatus.Accepted,
      label: t('appointment.statusAccepted'),
    },
    pending: {
      status: AppointmentStatus.Pending,
      label: t('appointment.statusPending'),
    },
    refused: {
      status: AppointmentStatus.Refused,
      label: t('appointment.statusRefused'),
    },
  };

  const currentDate = date
    ? startOfDay(new Date(date))
    : startOfDay(new Date());
  const currentStatus =
    status && AppointmentStatusLabels[status] ? status : 'accepted';

  const handleDateChange = (date: Date | undefined) => {
    if (!date) return;
    setDate(startOfDay(date));
  };

  const handleStatusChange = (value: keyof typeof AppointmentStatusLabels) => {
    if (!value) return;
    setStatus(value);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4 justify-between">
        <div className="flex flex-wrap items-end gap-4">
          <div className="space-y-1">
            <Typography variant="muted" size="small">
              {t('appointments.dateSelectLabel')}
            </Typography>
            <DatePicker date={currentDate} onDateChanged={handleDateChange} />
          </div>

          <div className="space-y-1">
            <Typography variant="muted" size="small">
              {t('appointments.statusLabel')}
            </Typography>
            <ToggleGroup
              type="single"
              onValueChange={handleStatusChange}
              value={currentStatus}
              className="w-fit border rounded-lg gap-0 overflow-hidden"
            >
              {Object.keys(AppointmentStatusLabels).map((s) => {
                const statusLabel = AppointmentStatusLabels[s];
                return (
                  <ToggleGroupItem
                    key={s}
                    value={s}
                    className={cn('rounded-none w-24', statusLabel.styles)}
                  >
                    {statusLabel.label}
                  </ToggleGroupItem>
                );
              })}
            </ToggleGroup>
          </div>
        </div>
        <div>
          <NavigateButton
            to={absoluteRoutes.appointmentsCreation}
            className="@sm:w-fit w-full"
          >
            <Plus />
            {t('appointmentsWidget.button')}
          </NavigateButton>
        </div>
      </div>

      <AppointmentsList
        startDate={currentDate}
        status={AppointmentStatusLabels[currentStatus].status}
        asTutor={asTutor}
      />
    </div>
  );
};

export default AppointmentsPage;
