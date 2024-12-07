import { useData } from '@/providers/data-provider';
import {
  TAppointment,
  TAppointmentFilterParams,
  TAppointmentPatchParams,
} from '@/types/appointments.types';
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

export const useGetAppointments = (
  filterParams: TAppointmentFilterParams = {}
) => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [queryKeys.appointments, filterParams],
    queryFn: () =>
      appointmentService.getAppointments(filterParams).then((res) => res.data),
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

export const usePatchAppointment = () => {
  const queryClient = useQueryClient();
  const { appointmentService } = useData();

  return useMutation({
    mutationFn: (params: {
      id: string;
      patchParams: TAppointmentPatchParams;
    }) =>
      appointmentService
        .patchAppointment(params.id, params.patchParams)
        .then((res) => res.data),
    onSuccess: (id) => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.appointments],
      });
      queryClient.invalidateQueries({ queryKey: [queryKeys.appointment] });
    },
  });
};
