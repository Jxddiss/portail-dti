import { BaseRepositoryImplAxios } from './BaseRepositoryImplAxios';
import { ApiCollection, CURRENT_API_URL } from '@/dao/constants/api.const';
import { TApiResponse, TAppointmentRepository } from '../Repository';
import { TAppointment } from '@/types/appointments.types';
import { convertToApiResponse } from './AxiosClient';

class AppointmentRepositoryImplAxios
  extends BaseRepositoryImplAxios<TAppointment>
  implements TAppointmentRepository
{
  protected collection = ApiCollection.Appointments;

  get(id: string) {
    return super.get(id);
  }

  async getActive(): Promise<TApiResponse<TAppointment | null>> {
    const instance = this.createInstance();
    const result = await instance
      .get<TAppointment | null>(`${CURRENT_API_URL}/${this.collection}/active`)
      .then(convertToApiResponse);
    return result;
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

  patch(id: string, params: any) {
    return super.patch(id, params);
  }

  delete(id: any) {
    return super.delete(id);
  }
}

export { AppointmentRepositoryImplAxios };
