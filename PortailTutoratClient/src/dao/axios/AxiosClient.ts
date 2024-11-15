import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { CURRENT_API_URL } from '../constants/api.const';
import { TApiResponse } from '../Repository';
import { getAccessToken } from '@/components/auth/auth.config';

export abstract class HttpClient {
  protected instance: AxiosInstance | undefined;

  protected createInstance(): AxiosInstance {
    this.instance = axios.create({
      baseURL: CURRENT_API_URL,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getAccessToken()}`,
      },
    });
    this.initializeResponseInterceptor();
    return this.instance;
  }

  private initializeResponseInterceptor = () => {
    this.instance?.interceptors.response.use(
      this.handleResponse,
      this.handleError
    );
  };

  private handleResponse = ({ data }: AxiosResponse) => data;

  private handleError = (error: any) => Promise.reject(error);
}

export const convertToApiResponse = (
  response: AxiosResponse
): Promise<TApiResponse<any>> => {
  return new Promise((resolve, reject) => {
    const result: TApiResponse<any> = {
      data: response.data,
      success: response.status >= 200 && response.status < 300,
      errors: response.data?.errors,
    };
    resolve(result);
  });
};
