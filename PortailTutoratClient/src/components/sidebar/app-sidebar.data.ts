import { Building, Contact, HelpCircle, Home } from 'lucide-react';
import { TNavData } from './app-sidebar.types';
import { absoluteRoutes } from '../router/routes.data';

export const sidebarData: TNavData = {
  user: {
    name: 'Ali Benkarrouch',
    email: '2268340@crosemont.qc.ca',
    avatar: '/profile_picture.svg',
  },
  items: [
    {
      title: 'my_space',
      url: absoluteRoutes.home,
      icon: Home,
      isActive: true,
      items: [
        {
          title: 'my_appointments',
          url: absoluteRoutes.appointments,
        },
      ],
    },
    {
      title: 'tutor_center',
      url: absoluteRoutes.tutor,
      icon: Contact,
      items: [
        {
          title: 'my_appointments',
          url: absoluteRoutes.tutorAppointments,
        },
        {
          title: 'my_hours',
          url: absoluteRoutes.hours,
        },
      ],
    },
    {
      title: 'portailDTI',
      url: absoluteRoutes.portailDTI,
      icon: Building,
    },
    {
      title: 'help',
      url: absoluteRoutes.help,
      icon: HelpCircle,
    },
  ],
};
