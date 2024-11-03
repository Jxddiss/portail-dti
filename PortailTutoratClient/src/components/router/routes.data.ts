import Resources from '@/@types/resources';

type TRoute = {
  url: string;
  breadcrumb: keyof Resources['translation'];
};

const defineRoutes = <T extends Record<string, TRoute>>(routes: T) => routes;

export const routes = defineRoutes({
  home: {
    url: '/',
    breadcrumb: 'my_space',
  },
  my_space: { url: 'home/', breadcrumb: 'my_space' },
  appointments: { url: 'appointments/', breadcrumb: 'my_appointments' },
  hours: { url: 'hours/', breadcrumb: 'my_hours' },
  tutor: { url: 'tutor/', breadcrumb: 'tutor_center' },
  requests: { url: 'requests/', breadcrumb: 'explore_requests' },
  help: { url: 'help/', breadcrumb: 'help' },
});

export const absoluteRoutes: Record<keyof typeof routes, string> = {
  home: `${routes.home.url}`,
  my_space: `/${routes.my_space.url}`,
  appointments: `${routes.my_space.url}${routes.appointments.url}`,
  hours: `${routes.my_space.url}${routes.hours.url}`,
  tutor: `/${routes.tutor.url}`,
  requests: `/${routes.tutor.url}${routes.requests.url}`,
  help: `/${routes.help.url}`,
};
