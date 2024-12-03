import { BaseRepositoryImplAxios } from './BaseRepositoryImplAxios';
import { ApiCollection } from '@/dao/constants/api.const';
import { TAppointmentRepository } from '../Repository';
import { TAppointment } from '@/types/appointments.types';

class AppointmentRepositoryImplAxios
  extends BaseRepositoryImplAxios<TAppointment>
  implements TAppointmentRepository
{
  protected collection = ApiCollection.Appointments;

  get(id: string) {
    return super.get(id);
  }

  getMany(params?: any) {
    return super.getMany(params);
  }

  create(appointment: TAppointment) {
    return super.create(appointment);
  }

  update(id: string, appointment: TAppointment) {
    return super.update(id, appointment);
  }

  delete(id: any) {
    return super.delete(id);
  }
}

export { AppointmentRepositoryImplAxios };
