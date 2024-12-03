import { useData } from '@/providers/data-provider';
import { TAppointment } from '@/types/appointments.types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const queryKeys = {
  appointment: 'appointment',
  appointments: 'appointments',
};

export const useGetAppointmentById = (id: string) => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [queryKeys.appointment, id],
    queryFn: () =>
      appointmentService.getAppointment(id).then((res) => res.data),
  });
};

export const useGetAppointments = () => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [queryKeys.appointments],
    queryFn: () => appointmentService.getAppointments().then((res) => res.data),
    initialData: [],
  });
};

export const useGetAppointmentsByDates = (startDate: Date, endDate: Date) => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [queryKeys.appointments, startDate, endDate],
    queryFn: () =>
      appointmentService
        .getAppointmentsFromDates(startDate, endDate)
        .then((res) => res.data),
    initialData: [],
  });
};

export const useCreateAppointment = () => {
  const queryClient = useQueryClient();
  const { appointmentService } = useData();

  return useMutation({
    mutationFn: (appointment: TAppointment) =>
      appointmentService.createAppointment(appointment).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.appointments] });
    },
  });
};
