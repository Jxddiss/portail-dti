import { TCommentRepository } from '@/dao/Repository';
import { TAppointmentComment } from '@/types/appointments.types';

class CommentService {
  private repository: TCommentRepository;

  public constructor(repository: TCommentRepository) {
    this.repository = repository;
  }

  public getCommentsByAppointment(appointmentId: string) {
    return this.repository.getManyByAppointmentId(appointmentId);
  }

  public createComment(comment: TAppointmentComment) {
    return this.repository.create(comment);
  }

  public updateComment(id: string, comment: TAppointmentComment) {
    return this.repository.update(id, comment);
  }

  public deleteComment(comment: TAppointmentComment) {
    return this.repository.delete(comment);
  }
}

export { CommentService };
