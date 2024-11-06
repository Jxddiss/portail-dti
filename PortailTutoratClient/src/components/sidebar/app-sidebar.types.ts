import { Translation } from '@/i18n';
import { LucideIcon } from 'lucide-react';

export type TNavUser = {
  name: string;
  email: string;
  avatar: string;
};

export type TNavData = {
  user: TNavUser;
  items: TNavItem[];
};

export type TNavItem = {
  title: keyof Translation['sidebar'];
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: TNavSubItem[];
};

export type TNavSubItem = {
  title: keyof Translation['sidebar'];
  url: string;
};
