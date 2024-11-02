import { Contact, HelpCircle, Home } from 'lucide-react';
import { TNavData } from './app-sidebar.types';

export const sidebarData: TNavData = {
  user: {
    name: 'Ali Benkarrouch',
    email: '2268340@crosemont.qc.ca',
    avatar: '/profile_picture.svg',
  },
  items: [
    {
      title: 'my_space',
      url: '#',
      icon: Home,
      isActive: true,
      items: [
        {
          title: 'my_appointments',
          url: '#',
        },
        {
          title: 'my_hours',
          url: '#',
        },
      ],
    },
    {
      title: 'tutor_center',
      url: '#',
      icon: Contact,
      items: [
        {
          title: 'explore_requests',
          url: '#',
        },
      ],
    },
    {
      title: 'help',
      url: '#',
      icon: HelpCircle,
    },
  ],
};
