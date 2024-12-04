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
    url: 'home/',
    breadcrumb: 'my_space',
  },
  appointments: { url: 'appointments/', breadcrumb: 'my_appointments' },
  appointmentsCreation: {
    url: 'appointments/create',
    breadcrumb: 'appointmentsCreation',
  },
  hours: { url: 'hours/', breadcrumb: 'my_hours' },
  tutor: { url: 'tutor/', breadcrumb: 'tutor_center' },
  requests: { url: 'requests/', breadcrumb: 'explore_requests' },
  help: { url: 'help/', breadcrumb: 'help' },
});

export const absoluteRoutes: Record<keyof typeof routes, string> = {
  home: `${routes.home.url}`,
  mySpace: `${routes.mySpace.url}`,
  appointments: `${routes.mySpace.url}${routes.appointments.url}`,
  appointmentsCreation: `${routes.mySpace.url}${routes.appointmentsCreation.url}`,
  tutor: `/${routes.tutor.url}`,
  hours: `${routes.tutor.url}${routes.hours.url}`,
  requests: `/${routes.tutor.url}${routes.requests.url}`,
  help: `/${routes.help.url}`,
};
