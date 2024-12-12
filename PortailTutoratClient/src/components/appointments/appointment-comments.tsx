import { FC, useEffect, useRef, useState } from 'react';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { ConfirmDialog } from '../dialog/confirm-dialog';
import { Input } from '../ui/input';
import { useTranslation } from 'react-i18next';
import {
  useCreateComment,
  useDeleteComment,
  useGetCommentsByAppointment,
} from '@/dao/hooks/use-comments';
import { useAuthentication } from '../auth/use-authentication';
import { Typography } from '../typography/typography';
import { Avatar, AvatarImage } from '../ui/avatar';
import Linkify from 'react-linkify';
import { Link } from 'react-router-dom';
import { List } from '../list/list';
import { useLocale } from '@/hooks/use-locale';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

type Props = {
  appointmentId: string;
};

const AppointmentComments: FC<Props> = ({ appointmentId }) => {
  const { user } = useAuthentication();
  const [commentOpen, setCommentOpen] = useState(false);

  const { t } = useTranslation();
  const locale = useLocale();

  const { data: comments } = useGetCommentsByAppointment(appointmentId);

  const createComment = useCreateComment();
  const deleteComment = useDeleteComment();

  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  const handleCreateComment = async () => {
    if (!commentInputRef.current) return;

    if (!commentInputRef.current.value.trim()) return;

    await createComment.mutate({
      appointmentId: appointmentId,
      user: user!,
      datetime: new Date(),
      content: commentInputRef.current.value,
      edited: false,
    });

    commentInputRef.current.value = '';
    setCommentOpen(false);
  };

  const handleDeleteComment = (id: string) => {
    deleteComment.mutate(id);
  };

  useEffect(() => {
    if (commentOpen) {
      commentInputRef.current?.focus();
    }
  }, [commentOpen]);

  const linkDecorator = (href: string, text: string, key: number) => {
    return (
      <Link
        to={href}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={' text-chart-2 break-words hover:underline'}
      >
        {href}
      </Link>
    );
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      {commentOpen ? (
        <div className="flex flex-col gap-2">
          <Textarea
            ref={commentInputRef}
            className="resize-none min-h-32"
            placeholder={t('comments.placeholder')}
          />
          <div className="flex gap-2">
            <Button onClick={handleCreateComment}>
              {t('comments.addButton')}
            </Button>
            <ConfirmDialog
              title={t('comments.cancelConfirmationTitle')}
              description={t('comments.cancelConfirmationDescription')}
              onConfirm={() => setCommentOpen(false)}
            />
          </div>
        </div>
      ) : (
        <Input
          className=" hover:bg-accent/50"
          placeholder={t('comments.placeholder')}
          onClick={() => setCommentOpen(true)}
        />
      )}
      <List className={cn(commentOpen ? 'h-72' : 'h-[26rem]')}>
        <div className="flex flex-col gap-8">
          {comments?.map((comment) => (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage src={comment.user.avatar} />
                </Avatar>
                <div className="flex gap-2 flex-wrap justify-between w-full items-center">
                  <Typography>
                    {comment.user.prénom} {comment.user.nom}
                  </Typography>
                  <Typography variant="muted" size="small">
                    {format(comment.datetime, 'PPP h:mm a', { locale: locale })}
                  </Typography>
                </div>
              </div>
              <Typography className=" whitespace-pre-wrap break-words">
                <Linkify componentDecorator={linkDecorator}>
                  {comment.content}
                </Linkify>
              </Typography>
              {comment.user.id == user?.id && (
                <div className="flex gap-4">
                  <ConfirmDialog
                    title={t('comments.cancelConfirmationTitle')}
                    description={t('comments.cancelConfirmationDescription')}
                    onConfirm={() => handleDeleteComment(comment.id!)}
                  >
                    <Button className="p-0" variant={'link'} size="sm">
                      {t('button.delete')}
                    </Button>
                  </ConfirmDialog>
                </div>
              )}
            </div>
          ))}
        </div>
      </List>
    </div>
  );
};

export { AppointmentComments };
