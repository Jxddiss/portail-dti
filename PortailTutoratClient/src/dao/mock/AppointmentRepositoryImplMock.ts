import { TAppointment } from '@/types/appointments.types';
import { TApiResponse, TAppointmentRepository } from '../Repository';
import { FakeTutors } from './data/fake-users';
import { getBetweenDates, mockAppointments } from './data/fake-appointments';
import { mockDelay } from './utils/mock-utils';

export class AppointmentRepositoryImplMock implements TAppointmentRepository {
  async get(id: string): Promise<TApiResponse<TAppointment>> {
    const appointment = mockAppointments.find((a) => a.id == id);

    const response: TApiResponse<TAppointment> = {
      data: appointment,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async getMany(): Promise<TApiResponse<TAppointment[]>> {
    const response: TApiResponse<TAppointment[]> = {
      data: mockAppointments,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async getFromDates(
    startDate: Date,
    endDate: Date
  ): Promise<TApiResponse<TAppointment[]>> {
    const response: TApiResponse<TAppointment[]> = {
      data: getBetweenDates(startDate, endDate),
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async create(appointment: TAppointment): Promise<TApiResponse<TAppointment>> {
    const newAppointment: TAppointment = {
      user: FakeTutors.user1,
      course: 'Fake course',
      subject: 'Fake subject',
      datetime: new Date(),
      duration: 30,
      files: [],
    };

    const response: TApiResponse<TAppointment> = {
      data: newAppointment,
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
    const updatedAppointment: TAppointment = {
      user: FakeTutors.user2,
      course: 'Updated fake course',
      subject: 'Fake subject',
      datetime: new Date(),
      duration: 60,
      files: [],
    };

    const response: TApiResponse<TAppointment> = {
      data: updatedAppointment,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async delete(id: any): Promise<TApiResponse<TAppointment>> {
    const deletedAppointment: TAppointment = {
      user: FakeTutors.user2,
      course: 'Deleted fake course',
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
