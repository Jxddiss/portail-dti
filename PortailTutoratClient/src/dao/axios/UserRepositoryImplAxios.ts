import { TUser } from '@/types/auth.types';
import { BaseRepositoryImplAxios } from './BaseRepositoryImplAxios';
import { ApiCollection, CURRENT_API_URL } from '@/dao/constants/api.const';
import { TApiResponse, TUserRepository } from '../Repository';
import { convertToApiResponse } from './AxiosClient';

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

  async getByRole(role: string): Promise<TApiResponse<TUser[]>> {
    const instance = this.createInstance();
    const result = await instance
      .get(`${CURRENT_API_URL}/${this.collection}/${role}`)
      .then(convertToApiResponse);
    return result as TApiResponse<TUser[]>;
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
