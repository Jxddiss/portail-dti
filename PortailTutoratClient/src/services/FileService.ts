import { TFileRepository } from '@/dao/Repository';

class FileService {
  private repository: TFileRepository;

  public constructor(repository: TFileRepository) {
    this.repository = repository;
  }

  public getFiles(appointmentId: string) {
    return this.repository.getManyForAppointment(appointmentId);
  }

  public createManyFilesForAppointment(
    appointmentId: string,
    formData: FormData
  ) {
    return this.repository.createManyForAppointment(appointmentId, formData);
  }

  public deleteFile(id: string) {
    return this.repository.delete(id);
  }
}

export { FileService };
