import { TAppointmentRepository } from '@/dao/Repository';
import {
  TAppointment,
  TAppointmentFilterParams,
} from '@/types/appointments.types';

class AppointmentService {
  private repository: TAppointmentRepository;

  public constructor(repository: TAppointmentRepository) {
    this.repository = repository;
  }

  public getAppointment(id: string) {
    return this.repository.get(id);
  }

  public getActiveAppointment() {
    return this.repository.getActive();
  }

  public getAppointments(filterParams: TAppointmentFilterParams) {
    return this.repository.getMany(filterParams);
  }

  public createAppointment(appointment: TAppointment) {
    return this.repository.create(appointment);
  }

  public updateAppointment(id: string, appointment: TAppointment) {
    return this.repository.update(id, appointment);
  }

  public patchAppointment(id: string, params: any) {
    return this.repository.patch(id, params);
  }

  public deleteAppointment(appointment: TAppointment) {
    return this.repository.delete(appointment);
  }
}

export { AppointmentService };
