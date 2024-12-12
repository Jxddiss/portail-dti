import { BaseRepositoryImplAxios } from './BaseRepositoryImplAxios';
import { ApiCollection, CURRENT_API_URL } from '@/dao/constants/api.const';
import { TFile } from '@/types/files.types';
import { TApiResponse, TFileRepository } from '../Repository';
import { convertToApiResponse } from './AxiosClient';

class FileRepositoryImplAxios
  extends BaseRepositoryImplAxios<TFile>
  implements TFileRepository
{
  protected collection = ApiCollection.Files;

  get(id: string) {
    return super.get(id);
  }

  getMany(params?: any) {
    return super.getMany(params);
  }

  create(file: TFile) {
    return super.create(file);
  }

  update(id: string, file: TFile) {
    return super.update(id, file);
  }

  patch(id: string, params: any) {
    return super.patch(id, params);
  }

  delete(id: any) {
    return super.delete(id);
  }

  async getManyForAppointment(
    appointmentId: string
  ): Promise<TApiResponse<TFile[]>> {
    const instance = this.createInstance();
    const result = await instance
      .get<TFile[]>(`${CURRENT_API_URL}/${this.collection}/${appointmentId}`)
      .then(convertToApiResponse);
    return result;
  }
  async createManyForAppointment(
    appointmentId: string,
    formData: FormData
  ): Promise<TApiResponse<TFile[]>> {
    const instance = this.createInstance();
    const result = await instance
      .post<TFile[]>(
        `${CURRENT_API_URL}/${this.collection}/${appointmentId}`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      )
      .then(convertToApiResponse);
    return result;
  }
}

export { FileRepositoryImplAxios };
