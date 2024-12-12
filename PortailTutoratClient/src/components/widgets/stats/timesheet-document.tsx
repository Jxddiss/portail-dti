import { Document, Page, Text, View } from '@react-pdf/renderer';
import { ComponentProps, FC } from 'react';
import { TimesheetGenerator } from './timesheet-generator';
import { useTranslation } from 'react-i18next';
import { createTw } from 'react-pdf-tailwind';
import { themeConfig } from '@/tailwind/theme.config';
import { TUser } from '@/types/auth.types';
import { TAppointment } from '../../../types/appointments.types';
import { add, format } from 'date-fns';

type Props = ComponentProps<typeof TimesheetGenerator> & { user: TUser };

const tw = createTw({
  theme: themeConfig,
});

const PageHeader = () => {
  const { t } = useTranslation();

  const styles = {
    container: 'flex gap-4 pb-4',
    text: 'text-center border-y p-4 border-orange-400 text-lg font-bold leading-none',
  };

  return (
    <View style={tw(styles.container)}>
      <Text style={tw(styles.text)}>{t('timesheet.title').toUpperCase()}</Text>
      <Text style={tw('text-xs text-red-500 text-center mb-4')}>
        {t('timesheet.warningMessage').toUpperCase()}
      </Text>
    </View>
  );
};

const TutorInformations = ({ prénom, nom, email }: TUser) => {
  const { t } = useTranslation();

  const employeeNumber = email.split('@')[0];

  const styles = {
    container: 'flex flex-row mb-4 gap-2',
    column: 'w-full flex gap-1',
    label: 'text-sm text-gray-400',
    value: 'text-base',
  };

  return (
    <View style={tw(styles.container)}>
      <View style={tw(styles.column)}>
        <Text style={tw(styles.label)}>{t('timesheet.tutor.lastname')}</Text>
        <Text style={tw(styles.value)}>{nom}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text style={tw(styles.label)}>{t('timesheet.tutor.firstname')}</Text>
        <Text style={tw(styles.value)}>{prénom}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text style={tw(styles.label)}>
          {t('timesheet.tutor.employeeNumber')}
        </Text>
        <Text style={tw(styles.value)}>{employeeNumber}</Text>
      </View>
    </View>
  );
};

const AppointmentsTableHeader = ({}) => {
  const { t } = useTranslation();

  const styles = {
    container:
      'flex flex-row border border-gray-600 bg-gray-800 p-2 text-xs font-bold',
    column: 'w-full p-1',
  };

  return (
    <View style={tw(styles.container)}>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.weekNumber')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.date')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.from')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.to')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.duration')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.tutoredStudent')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.course')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.group')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{t('timesheet.table.subject')}</Text>
      </View>
    </View>
  );
};

const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}h ${remainingMinutes}m`;
};

const AppointmentsTableRow = (appointment: TAppointment, { ...props }) => {
  const { t } = useTranslation();

  const styles = {
    container: 'flex flex-row border border-gray-600 p-2 text-xs',
    column: 'w-full p-1',
  };

  return (
    <View style={tw(styles.container)} {...props}>
      <View style={tw(styles.column)}>
        <Text>
          {t('timesheet.formattedDay', { date: appointment.datetime })}
        </Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>
          {t('timesheet.formattedDate', { date: appointment.datetime })}
        </Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{format(appointment.datetime, "HH'h'mm")}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>
          {format(
            add(appointment.datetime, { minutes: appointment.duration }),
            "HH'h'mm"
          )}
        </Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{formatDuration(appointment.duration)}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>
          {appointment.tutor.prénom} {appointment.tutor.nom}
        </Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.subject}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{'-'}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.subject}</Text>
      </View>
    </View>
  );
};

const TimesheetDocument: FC<Props> = ({
  date,
  appointments,
  totalHours,
  totalStudents,
  user,
}) => {
  const { t } = useTranslation();

  const roundedTotalHours = Math.round(totalHours * 100) / 100;

  return (
    <Document>
      <Page
        size="A4"
        orientation="landscape"
        style={tw('bg-gray-900 text-white p-8')}
      >
        <View style={tw('border border-gray-600 p-6 w-full')}>
          <PageHeader />
          <TutorInformations {...user} />

          {/* Table Header */}
          <AppointmentsTableHeader />

          {/* Table Rows */}
          {appointments.map((row, i) => (
            <AppointmentsTableRow key={i} {...row} />
          ))}

          {/* Totals and Signatures */}
          <View style={tw('mt-4')}>
            <View style={tw('flex flex-row justify-between text-xs')}>
              <Text>
                {t('timesheet.totalHours')}: {roundedTotalHours}
              </Text>
              <Text>
                {t('timesheet.appointmentsCount')}: {appointments.length}
              </Text>
              <Text>
                {t('timesheet.studentsCount')}: {totalStudents}
              </Text>
            </View>
            <View style={tw('mt-4 text-xs')}>
              <Text>
                {t('timesheet.tutorSignature')}: {user.prénom} {user.nom}
              </Text>
              <Text>{t('timesheet.teacherSignature')}:</Text>
              <Text>{t('timesheet.managerSignature')}:</Text>
              <Text>Date : {t('timesheet.formattedDate', { date: date })}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export { TimesheetDocument };
