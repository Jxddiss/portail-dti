import { TAppointment, TAppointmentComment } from '@/types/appointments.types';
import { TUser } from '@/types/auth.types';
import { TFile } from '@/types/files.types';

export type TApiResponse<T> = {
  data: T;
  success?: boolean;
  errors: any;
};

export type TBaseRepository<T> = {
  get(id: any): Promise<TApiResponse<T>>;
  getMany(params?: any): Promise<TApiResponse<T[]>>;
  create(item: T): Promise<TApiResponse<T>>;
  update(id: any, item: T): Promise<TApiResponse<T>>;
  patch(id: any, params?: any): Promise<TApiResponse<T>>;
  delete(id: any): Promise<TApiResponse<T>>;
};

export type TUserRepository = TBaseRepository<TUser> & {
  getByRole: (role: string) => Promise<TApiResponse<TUser[]>>;
};

export type TAppointmentRepository = TBaseRepository<TAppointment> & {
  getActive(): Promise<TApiResponse<TAppointment | null>>;
};
export type TFileRepository = TBaseRepository<TFile> & {
  getManyForAppointment(appointmentId: string): Promise<TApiResponse<TFile[]>>;
  createManyForAppointment(
    appointmentId: string,
    formData: FormData
  ): Promise<TApiResponse<TFile[]>>;
};

export type TCommentRepository = TBaseRepository<TAppointmentComment> & {
  getManyByAppointmentId(
    appointmentId: string
  ): Promise<TApiResponse<TAppointmentComment[]>>;
};
