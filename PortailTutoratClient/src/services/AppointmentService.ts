import { TAppointmentRepository } from '@/dao/Repository';
import { TAppointment } from '@/types/appointments.types';

class AppointmentService {
  private repository: TAppointmentRepository;

  public constructor(repository: TAppointmentRepository) {
    this.repository = repository;
  }

  public getAppointment(id: string) {
    return this.repository.get(id);
  }

  public getAppointments() {
    return this.repository.getMany();
  }

  public getAppointmentsFromDates(startDate: Date, endDate: Date) {
    return this.repository.getFromDates(startDate, endDate);
  }

  public createAppointment(appointment: TAppointment) {
    return this.repository.create(appointment);
  }

  public updateAppointment(id: string, appointment: TAppointment) {
    return this.repository.update(id, appointment);
  }

  public deleteAppointment(appointment: TAppointment) {
    return this.repository.delete(appointment);
  }
}

export { AppointmentService };
