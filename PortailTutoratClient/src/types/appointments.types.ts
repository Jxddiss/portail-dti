import { TUser } from '@/types/auth.types';
import { TFile } from './files.types';

export type TAppointment = {
  id?: string;
  tutor: TUser;
  tutored: TUser;
  subject: string;
  datetime: Date;
  duration: number;
  accepted: boolean;
  files: TFile[];
};
