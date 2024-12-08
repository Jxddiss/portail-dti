import { TUserRepository } from '@/dao/Repository';

class UserService {
  private repository: TUserRepository;

  public constructor(repository: TUserRepository) {
    this.repository = repository;
  }

  public getUser(id: string) {
    return this.repository.get(id);
  }

  public getUsers() {
    return this.repository.getMany();
  }

  public getUsersByRole(role: string) {
    return this.repository.getByRole(role);
  }
}

export { UserService };
