import { Document, Page, Text, View } from '@react-pdf/renderer';
import { ComponentProps, FC } from 'react';
import { TimesheetGenerator } from './timesheet-generator';
import { useTranslation } from 'react-i18next';
import { createTw } from 'react-pdf-tailwind';
import { themeConfig } from '@/tailwind/theme.config';
import { TUser } from '@/components/auth/auth.types';
import { TAppointment } from '../appointments/appointments.types';

type Props = ComponentProps<typeof TimesheetGenerator> & { user: TUser };

const tw = createTw({
  theme: themeConfig,
});

const PageHeader = () => {
  const styles = {
    container: 'flex gap-4 pb-4',
    text: 'text-center border-y p-4 border-orange-400 text-lg font-bold leading-none',
  };

  return (
    <View style={tw(styles.container)}>
      <Text style={tw(styles.text)}>
        CAIR - DÉCLARATION DE TEMPS POUR LES TUTEURS ET TUTRICES
      </Text>
      <Text style={tw('text-xs text-red-500 text-center mb-4')}>
        À COMPLÉTER CHAQUE FIN DE SEMAINE, S'IL Y A AIDE, ET À TRANSMETTRE À
        VOTRE RESPONSABLE DE TUTORAT À CHAQUE FIN DE SEMAINE SVP
      </Text>
    </View>
  );
};

const TutorInformations = ({ firstname, lastname, email }: TUser) => {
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
        <Text style={tw(styles.label)}>Nom</Text>
        <Text style={tw(styles.value)}>{lastname}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text style={tw(styles.label)}>Prénom</Text>
        <Text style={tw(styles.value)}>{firstname}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text style={tw(styles.label)}>Numéro d'employé</Text>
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
        <Text>{t('appointmentsWidget.button')}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>Date</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>De</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>A</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>Durée</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>Étudiant tutoré</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>Cours</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>Groupe</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>Sujet(s) de l’intervention</Text>
      </View>
    </View>
  );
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
        <Text>{appointment.datetime.getDate()}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.datetime.toLocaleDateString()}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{'12:00'}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{'15:00'}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.duration}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.user.fullname}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.course}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{'-'}</Text>
      </View>
      <View style={tw(styles.column)}>
        <Text>{appointment.course}</Text>
      </View>
    </View>
  );
};

const StatsPdfDocument: FC<Props> = ({
  date,
  appointments,
  totalHours,
  totalStudents,
  user,
}) => {
  const { t } = useTranslation();

  return (
    <Document>
      <Page
        size='A4'
        orientation='landscape'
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
              <Text>Total heures: {totalHours}</Text>
              <Text>Nombre de rencontres: {appointments.length}</Text>
              <Text>Nombre d’étudiants : {totalStudents}</Text>
            </View>
            <View style={tw('mt-4 text-xs')}>
              <Text>
                Signature du salarié-élève : Nicholson Rainville Jacques
              </Text>
              <Text>Signature de l’enseignant-superviseur :</Text>
              <Text>Signature du gestionnaire :</Text>
              <Text>Date : 2024-04-19</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export { StatsPdfDocument };
