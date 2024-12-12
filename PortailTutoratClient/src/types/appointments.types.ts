import { TUser } from '@/types/auth.types';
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

export type TMessage = {
  id: string;
  content: string;
  sender: TUser;
  datetime: Date;
  type: 'text';
};

export type TAppointmentConversation = {
  id: string;
  appointmentId: string;
  messages: TMessage[];
};

export type TAppointmentComment = {
  id?: string;
  appointmentId: string;
  user: TUser;
  content: string;
  datetime: Date;
  edited: boolean;
};
