import { TApiResponse, TBaseRepository } from '../Repository';
import { convertToApiResponse, HttpClient } from './AxiosClient';
import { ApiCollection, CURRENT_API_URL } from '../constants/api.const';

export abstract class BaseRepositoryImplAxios<T>
  extends HttpClient
  implements TBaseRepository<T>
{
  protected collection: ApiCollection | undefined;

  public async get(id: string): Promise<TApiResponse<T>> {
    const instance = this.createInstance();
    const result = await instance
      .get(`${CURRENT_API_URL}/${this.collection}/${id}`)
      .then(convertToApiResponse);
    return result as TApiResponse<T>;
  }

  public async getMany(params?: any): Promise<TApiResponse<T[]>> {
    const instance = this.createInstance();
    const result = await instance
      .get(`${CURRENT_API_URL}/${this.collection}/`, { params: params })
      .then(convertToApiResponse);
    return result as TApiResponse<T[]>;
  }

  public async create(item: T): Promise<TApiResponse<T>> {
    const instance = this.createInstance();
    const result = await instance
      .post(`${CURRENT_API_URL}/${this.collection}/`, item)
      .then(convertToApiResponse);
    return result as TApiResponse<T>;
  }

  public async update(id: string, item: T): Promise<TApiResponse<T>> {
    const instance = this.createInstance();
    const result = await instance
      .put(`${CURRENT_API_URL}/${this.collection}/${id}`, item)
      .then(convertToApiResponse);
    return result as TApiResponse<T>;
  }

  public async patch(id: string, params: any): Promise<TApiResponse<T>> {
    const instance = this.createInstance();
    const result = await instance
      .patch(`${CURRENT_API_URL}/${this.collection}/${id}`, params)
      .then(convertToApiResponse);
    return result as TApiResponse<T>;
  }

  public async delete(id: any): Promise<TApiResponse<T>> {
    const instance = this.createInstance();
    const result = await instance
      .delete(`${CURRENT_API_URL}/${this.collection}/${id}`)
      .then(convertToApiResponse);
    return result as TApiResponse<T>;
  }
}
