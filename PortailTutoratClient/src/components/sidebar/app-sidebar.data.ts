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
      title: 'Mon espace',
      url: '#',
      icon: Home,
      isActive: true,
      items: [
        {
          title: 'Mes rendez-vous',
          url: '#',
        },
        {
          title: 'Mes heures',
          url: '#',
        },
      ],
    },
    {
      title: 'Espace Tutorat',
      url: '#',
      icon: Contact,
      items: [
        {
          title: 'Explorer les demandes',
          url: '#',
        },
      ],
    },
    {
      title: 'Aides',
      url: '#',
      icon: HelpCircle,
    },
  ],
};
