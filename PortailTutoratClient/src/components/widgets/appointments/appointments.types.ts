import { TUser } from '@/components/auth/auth.types';

export type TAppointment = {
  user: TUser;
  course: string;
  datetime: Date;
  duration: number;
};
