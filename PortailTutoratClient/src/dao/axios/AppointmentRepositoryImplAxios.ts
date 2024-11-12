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

  getMany() {
    return super.getMany();
  }

  public async getFromDates(
    startDate: Date,
    endDate: Date
  ): Promise<TApiResponse<TAppointment[]>> {
    const instance = this.createInstance();
    const result = await instance
      .get(`${CURRENT_API_URL}/${this.collection}/`, {
        params: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        },
      })
      .then(convertToApiResponse);
    return result as TApiResponse<TAppointment[]>;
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
