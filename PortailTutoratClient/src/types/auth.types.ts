import { Role } from '@/enums/roles';

export type TUser = {
  id?: string;
  email: string;
  prénom: string;
  nom: string;
  avatar: string;
  role: Role[];
};
