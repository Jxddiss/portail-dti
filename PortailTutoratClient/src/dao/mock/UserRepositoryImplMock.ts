import { TUser } from '@/types/auth.types';
import { TApiResponse, TUserRepository } from '../Repository';
import { FakeTutors } from './data/fake-users';
import { mockDelay } from './utils/mock-utils';

export class UserRepositoryImplMock implements TUserRepository {
  async get(id: string): Promise<TApiResponse<TUser>> {
    const response: TApiResponse<TUser> = {
      data: FakeTutors.user1,
      success: true,
      errors: null,
    };
    return new Promise((resolve) => resolve(response));
  }

  async getMany(): Promise<TApiResponse<TUser[]>> {
    const response: TApiResponse<TUser[]> = {
      data: [
        FakeTutors.user1,
        FakeTutors.user2,
        FakeTutors.user3,
        FakeTutors.user4,
      ],
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async getByRole(role: string): Promise<TApiResponse<TUser[]>> {
    const response: TApiResponse<TUser[]> = {
      data: [FakeTutors.user1, FakeTutors.user2],
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async create(user: TUser): Promise<TApiResponse<TUser>> {
    const newUser: TUser = {
      email: 'newUser@email.com',
      prénom: 'New',
      nom: 'User',
      avatar: 'https://robohash.org/NewUser',
    };

    const response: TApiResponse<TUser> = {
      data: newUser,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async update(id: string, user: TUser): Promise<TApiResponse<TUser>> {
    const updatedUser: TUser = {
      email: 'updatedUser@email.com',
      prénom: 'Updated',
      nom: 'User',
      avatar: 'https://robohash.org/UpdatedUser',
    };

    const response: TApiResponse<TUser> = {
      data: updatedUser,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async patch(id: string, params: any): Promise<TApiResponse<TUser>> {
    const updatedUser: TUser = {
      email: 'updatedUser@email.com',
      prénom: 'Updated',
      nom: 'User',
      avatar: 'https://robohash.org/UpdatedUser',
    };

    const response: TApiResponse<TUser> = {
      data: updatedUser,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }

  async delete(id: any): Promise<TApiResponse<TUser>> {
    const deletedUser: TUser = {
      email: 'deletedUser@email.com',
      prénom: 'Deleted',
      nom: 'User',
      avatar: 'https://robohash.org/DeletedUser',
    };

    const response: TApiResponse<TUser> = {
      data: deletedUser,
      success: true,
      errors: null,
    };

    await mockDelay();
    return new Promise((resolve) => resolve(response));
  }
}
