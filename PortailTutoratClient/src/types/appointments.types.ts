import { TUser } from '@/types/auth.types';
import { TFile } from './files.types';
import { AppointmentStatus } from '@/enums/appointments';

export type TAppointment = {
  id?: string;
  subject: string;
  description?: string;
  datetime: Date;
  duration: number;
  status: AppointmentStatus;
  tutor: TUser;
  tutored: TUser;
  files: TFile[];
};

export type TAppointmentFilterParams = {
  startDate?: Date;
  endDate?: Date;
  status?: AppointmentStatus;
  asTutor?: boolean;
};

export type TAppointmentPatchParams = {
  subject?: string;
  description?: string;
  datetime?: Date;
  duration?: number;
  status?: AppointmentStatus;
};
