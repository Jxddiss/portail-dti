import { TAppointment } from '@/types/appointments.types';
import { TUser } from '@/types/auth.types';

export type TApiResponse<T> = {
  data?: T;
  success?: boolean;
  errors: any;
};

export type TBaseRepository<T> = {
  get(id: any): Promise<TApiResponse<T>>;
  getMany(): Promise<TApiResponse<T[]>>;
  create(item: T): Promise<TApiResponse<T>>;
  update(id: any, item: T): Promise<TApiResponse<T>>;
  delete(id: any): Promise<TApiResponse<T>>;
};

export type TUserRepository = TBaseRepository<TUser> & {
  getByRole: (role: string) => Promise<TApiResponse<TUser[]>>;
};

export type TAppointmentRepository = TBaseRepository<TAppointment> & {
  getFromDates(
    startDate: Date,
    endDate: Date
  ): Promise<TApiResponse<TAppointment[]>>;
};
