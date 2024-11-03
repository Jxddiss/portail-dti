export const routes = {
  home: '/',
  appointments: 'appointments/',
  hours: 'hours/',
  tutor: 'tutor/',
  requests: 'requests/',
  help: 'help/',
};

export const absoluteRoutes: Record<keyof typeof routes, string> = {
  home: `${routes.home}`,
  appointments: `/${routes.appointments}`,
  hours: `/${routes.hours}`,
  tutor: `/${routes.tutor}`,
  requests: `/${routes.requests}`,
  help: `/${routes.help}`,
};
