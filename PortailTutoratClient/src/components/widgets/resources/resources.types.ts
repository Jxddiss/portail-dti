import { Translation } from '@/i18n';

export type TResource = {
  title: string;
  description: string;
  tags: (keyof Translation['tags'])[];
  url: string;
};
