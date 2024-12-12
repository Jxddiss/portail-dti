import { useData } from '@/providers/data-provider';
import { TAppointmentComment } from '@/types/appointments.types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const queryKeys = {
  comments: 'comments',
};

export const useGetCommentsByAppointment = (appointmentId: string) => {
  const { commentService } = useData();

  return useQuery({
    queryKey: [queryKeys.comments, appointmentId],
    queryFn: () =>
      commentService
        .getCommentsByAppointment(appointmentId)
        .then((res) => res.data),
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  const { commentService } = useData();

  return useMutation({
    mutationFn: (comment: TAppointmentComment) =>
      commentService.createComment(comment).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.comments] });
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  const { commentService } = useData();

  return useMutation({
    mutationFn: (params: { id: string; comment: TAppointmentComment }) =>
      commentService
        .updateComment(params.id, params.comment)
        .then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.comments] });
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  const { commentService } = useData();

  return useMutation({
    mutationFn: (comment: TAppointmentComment) =>
      commentService.deleteComment(comment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.comments] });
    },
  });
};
