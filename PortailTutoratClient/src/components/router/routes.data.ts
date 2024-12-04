import { Translation } from '@/i18n';

type TRoute = {
  url: string;
  breadcrumb: keyof Translation['sidebar'];
};

const defineRoutes = <T extends Record<string, TRoute>>(routes: T) => routes;

export const routes = defineRoutes({
  home: {
    url: '/',
    breadcrumb: 'my_space',
  },
  mySpace: {
    url: 'home',
    breadcrumb: 'my_space',
  },
  appointments: { url: 'appointments', breadcrumb: 'my_appointments' },
  appointmentDetails: { url: 'details', breadcrumb: 'appointment_details' },
  appointmentsCreation: {
    url: 'create',
    breadcrumb: 'appointment_create',
  },
  hours: { url: 'hours', breadcrumb: 'my_hours' },
  tutor: { url: 'tutor', breadcrumb: 'tutor_center' },
  requests: { url: 'requests', breadcrumb: 'explore_requests' },
  help: { url: 'help', breadcrumb: 'help' },
});

export const absoluteRoutes = {
  home: `${routes.home.url}`,
  mySpace: `/${routes.mySpace.url}`,
  appointments: `/${routes.mySpace.url}/${routes.appointments.url}`,
  appointmentDetails: `/${routes.mySpace.url}/${routes.appointments.url}/${routes.appointmentDetails.url}`,
  appointmentsCreation: `/${routes.mySpace.url}/${routes.appointments.url}/${routes.appointmentsCreation.url}`,
  tutor: `/${routes.tutor.url}`,
  tutorAppointments: `/${routes.tutor.url}/${routes.appointments.url}`,
  tutorAppointmentDetails: `/${routes.tutor.url}/${routes.appointments.url}/${routes.appointmentDetails.url}`,
  hours: `/${routes.tutor.url}/${routes.hours.url}`,
  requests: `/${routes.tutor.url}/${routes.requests.url}`,
  help: `/${routes.help.url}`,
};
