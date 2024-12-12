import { BaseRepositoryImplAxios } from './BaseRepositoryImplAxios';
import { ApiCollection, CURRENT_API_URL } from '@/dao/constants/api.const';
import { TApiResponse, TCommentRepository } from '../Repository';
import { TAppointmentComment } from '@/types/appointments.types';
import { convertToApiResponse } from './AxiosClient';

class CommentRepositoryImplAxios
  extends BaseRepositoryImplAxios<TAppointmentComment>
  implements TCommentRepository
{
  protected collection = ApiCollection.Comments;

  get(id: string) {
    return super.get(id);
  }

  getMany(params?: any) {
    return super.getMany(params);
  }

  async getManyByAppointmentId(
    appointmentId: string
  ): Promise<TApiResponse<TAppointmentComment[]>> {
    const instance = this.createInstance();
    const result = await instance
      .get<TAppointmentComment[]>(
        `${CURRENT_API_URL}/${this.collection}/${appointmentId}`
      )
      .then(convertToApiResponse);
    return result;
  }

  create(comment: TAppointmentComment) {
    return super.create(comment);
  }

  update(id: string, comment: TAppointmentComment) {
    return super.update(id, comment);
  }

  delete(id: any) {
    return super.delete(id);
  }
}

export { CommentRepositoryImplAxios };
