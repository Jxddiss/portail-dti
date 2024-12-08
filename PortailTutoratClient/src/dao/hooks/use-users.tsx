import { useData } from '@/providers/data-provider';
import { useQuery } from '@tanstack/react-query';

const queryKeys = {
  user: 'user',
  users: 'users',
};

export const useGetUserById = (id: string) => {
  const { userService } = useData();

  return useQuery({
    queryKey: [queryKeys.user, id],
    queryFn: () => userService.getUser(id).then((res) => res.data),
  });
};

export const useGetUsers = () => {
  const { userService } = useData();

  return useQuery({
    queryKey: [queryKeys.users],
    queryFn: () => userService.getUsers().then((res) => res.data),
    initialData: [],
  });
};

export const useGetUsersByRole = (role: string) => {
  const { userService } = useData();

  return useQuery({
    queryKey: [queryKeys.users, role],
    queryFn: () => userService.getUsersByRole(role).then((res) => res.data),
    initialData: [],
  });
};
