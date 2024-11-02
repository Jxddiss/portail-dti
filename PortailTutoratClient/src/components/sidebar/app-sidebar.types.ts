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
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: TNavSubItem[];
};

export type TNavSubItem = {
  title: string;
  url: string;
};
