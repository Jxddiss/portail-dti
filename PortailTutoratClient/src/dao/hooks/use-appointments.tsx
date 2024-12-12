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
  files: 'files',
  activeAppointment: 'activeAppointment',
};

export const useGetAppointmentById = (id: string) => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [queryKeys.appointment, id],
    queryFn: () =>
      appointmentService.getAppointment(id).then((res) => res.data),
  });
};

export const useGetActiveAppointment = () => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [queryKeys.activeAppointment],
    queryFn: () =>
      appointmentService.getActiveAppointment().then((res) => res.data),
    refetchInterval: 60000,
    refetchOnWindowFocus: true,
  });
};

export const useGetAppointments = (
  filterParams: TAppointmentFilterParams = {}
) => {
  const { appointmentService } = useData();

  return useQuery({
    queryKey: [
      queryKeys.appointments,
      filterParams.status && filterParams.status,
      filterParams.asTutor && filterParams.asTutor,
      filterParams.startDate && filterParams.startDate.toString(),
      filterParams.endDate && filterParams.endDate.toString(),
    ],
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
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.appointments],
      });
      queryClient.invalidateQueries({ queryKey: [queryKeys.appointment] });
    },
  });
};

export const useGetAppointmentFiles = (appointmentId: string) => {
  const { fileService } = useData();

  return useQuery({
    queryKey: [queryKeys.files, appointmentId],
    queryFn: () => fileService.getFiles(appointmentId).then((res) => res.data),
  });
};

export const useCreateAppointmentFiles = () => {
  const queryClient = useQueryClient();
  const { fileService } = useData();

  return useMutation({
    mutationFn: (params: { appointmentId: string; formData: FormData }) =>
      fileService
        .createManyFilesForAppointment(params.appointmentId, params.formData)
        .then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.files],
      });
    },
  });
};
