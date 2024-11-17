import { TUser } from '@/types/auth.types';
import { BaseRepositoryImplAxios } from './BaseRepositoryImplAxios';
import { ApiCollection } from '@/dao/constants/api.const';
import { TUserRepository } from '../Repository';

class UserRepositoryImplAxios
  extends BaseRepositoryImplAxios<TUser>
  implements TUserRepository
{
  protected collection = ApiCollection.Users;

  get(id: string) {
    return super.get(id);
  }

  getMany() {
    return super.getMany();
  }

  create(user: TUser) {
    return super.create(user);
  }

  update(id: string, user: TUser) {
    return super.update(id, user);
  }

  delete(id: any) {
    return super.delete(id);
  }
}

export { UserRepositoryImplAxios };
