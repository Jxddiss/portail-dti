import { TUser } from '@/types/auth.types';

export type TAppointment = {
  user: TUser;
  course: string;
  datetime: Date;
  duration: number;
};
