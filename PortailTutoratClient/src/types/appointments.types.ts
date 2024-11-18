import { TUser } from '@/types/auth.types';
import { TFile } from './files.types';

export type TAppointment = {
  id?: string;
  user: TUser;
  subject: string;
  course: string;
  datetime: Date;
  duration: number;
  files: TFile[];
};
