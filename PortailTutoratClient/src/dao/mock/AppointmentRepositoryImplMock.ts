import {
  TAppointment,
  TAppointmentPatchParams,
} from '@/types/appointments.types';
import { TApiResponse, TAppointmentRepository } from '../Repository';
import { FakeTutors } from './data/fake-users';
import { getBetweenDates, mockAppointments } from './data/fake-appointments';
import { mockDelay } from './utils/mock-utils';
import { AppointmentStatus } from '@/enums/appointments';

export class AppointmentRepositoryImplMock implements TAppointmentRepository {
  async get(id: string): Promise<TApiResponse<TAppointment>> {
    const appointment = mockAppointments.find((a) => a.id == id);

    if (!appointment) throw Error('Aucun appointment trouvé');

    const response: TApiResponse<TAppointment> = {
      data: appointment,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async getMany(params?: any): Promise<TApiResponse<TAppointment[]>> {
    const response: TApiResponse<TAppointment[]> = {
      data: mockAppointments,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async create(appointment: TAppointment): Promise<TApiResponse<TAppointment>> {
    const response: TApiResponse<TAppointment> = {
      data: appointment,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async update(
    id: string,
    appointment: TAppointment
  ): Promise<TApiResponse<TAppointment>> {
    const response: TApiResponse<TAppointment> = {
      data: appointment,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async patch(
    id: string,
    params: TAppointmentPatchParams
  ): Promise<TApiResponse<TAppointment>> {
    const appointment: TAppointment = {
      id: id,
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      status: AppointmentStatus.Pending,
      subject: 'Fake subject',
      datetime: new Date(),
      duration: 60,
      files: [],
    };

    const response: TApiResponse<TAppointment> = {
      data: { ...appointment, ...params },
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async delete(id: any): Promise<TApiResponse<TAppointment>> {
    const deletedAppointment: TAppointment = {
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      status: AppointmentStatus.Pending,
      subject: 'Fake subject',
      datetime: new Date(),
      duration: 60,
      files: [],
    };

    const response: TApiResponse<TAppointment> = {
      data: deletedAppointment,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }
}
