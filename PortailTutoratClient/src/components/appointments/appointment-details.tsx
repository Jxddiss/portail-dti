import { Typography } from '@/components/typography/typography';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { TAppointment } from '@/types/appointments.types';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { addMinutes } from 'date-fns';
import { FC } from 'react';
import { FilesViewer } from '../files/files-viewer';
import { Button } from '../ui/button';
import { AppointmentStatus } from '@/enums/appointments';
import {
  useAppointmentDatetimeFormatting,
  useAppointmentUser,
} from '@/hooks/use-appointments';
import { ConfirmDialog } from '../dialog/confirm-dialog';
import {
  useGetAppointmentById,
  useGetAppointmentFiles,
  usePatchAppointment,
} from '@/dao/hooks/use-appointments';
import { useTranslation } from 'react-i18next';
import { FileUploadForm } from '../forms/file-upload-form';

type Props = TAppointment;

const AppointmentDetails: FC<Props> = ({
  id,
  tutor,
  tutored,
  datetime,
  duration,
  subject,
  description,
  status,
  ...props
}) => {
  const { user } = useAppointmentUser({ tutor, tutored });
  const { timeRange, date } = useAppointmentDatetimeFormatting(
    datetime,
    duration
  );

  const { data: files } = useGetAppointmentFiles(id!);

  const { t } = useTranslation();

  const patchAppointment = usePatchAppointment();

  const canCancelAppointment = () => {
    return (
      status != AppointmentStatus.Refused &&
      new Date(datetime).getTime() > new Date().getTime()
    );
  };

  const handleCancelAppointment = () => {
    patchAppointment.mutate({
      id: id!,
      patchParams: { status: AppointmentStatus.Refused },
    });
  };

  const statusBadge = () => {
    return (
      <div>
        {status == AppointmentStatus.Accepted && (
          <Badge className="bg-green-500">
            {t('appointment.statusAccepted')}
          </Badge>
        )}
        {status == AppointmentStatus.Pending && (
          <Badge className="bg-orange-500">
            {t('appointment.statusPending')}
          </Badge>
        )}
        {status == AppointmentStatus.Refused && (
          <Badge className="bg-red-500">{t('appointment.statusRefused')}</Badge>
        )}
      </div>
    );
  };

  return (
    <div className="rounded-sm space-y-4 @container" {...props}>
      <div></div>
      <div className="bg-accent rounded-lg p-8 space-y-8">
        <div className="flex justify-center @lg:justify-between gap-8 items-center flex-wrap">
          <div className="flex gap-8 items-center flex-wrap justify-center">
            <Avatar className="w-24 h-24">
              <AvatarImage src={user.avatar} className="bg-background" />
            </Avatar>
            <div>
              <Typography variant="title">
                {user.prénom} {user.nom}
              </Typography>
              <Typography>{user.email}</Typography>
            </div>
          </div>
          <div className="text-right">
            <Typography variant="title">{timeRange}</Typography>
            <Typography>{date}</Typography>
          </div>
        </div>
        <div className="space-x-2">
          {status == AppointmentStatus.Accepted && (
            <Button
              disabled={
                new Date().getTime() < new Date(datetime).getTime() ||
                new Date().getTime() >
                  addMinutes(new Date(datetime), duration).getTime()
              }
            >
              {t('appointment.joinBtn')}
            </Button>
          )}
          {canCancelAppointment() && (
            <ConfirmDialog onConfirm={handleCancelAppointment}>
              <Button
                variant={'destructive'}
                disabled={new Date().getTime() > new Date(datetime).getTime()}
              >
                {t('appointment.cancel')}
              </Button>
            </ConfirmDialog>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 px-8 @4xl:grid-cols-2">
        <div className="space-y-4">
          {statusBadge()}
          <Typography variant="title" size="large">
            {subject}
          </Typography>
          <div className="w-full">
            <Typography variant="muted" size="small">
              {t('appointment.descriptionLabel')}
            </Typography>
            {description ? (
              <Typography>{description}</Typography>
            ) : (
              <Typography variant="muted">
                {t('appointment.noDescription')}
              </Typography>
            )}
          </div>
        </div>

        <Tabs defaultValue="files" className="rounded-sm">
          <TabsList className="grid w-72 grid-cols-2 mb-2">
            <TabsTrigger value="files" className="flex items-center gap-2">
              <Typography>{t('appointment.files')}</Typography>
              <Badge className="p-1 h-5 aspect-square rounded-full border-none flex justify-center items-center leading-none">
                {files?.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="notes">{t('appointment.notes')}</TabsTrigger>
          </TabsList>
          <Separator />
          <div>
            <TabsContent
              value="files"
              className="bg-accent p-2 rounded-lg space-y-2"
            >
              <FilesViewer files={files ?? []} />
              <div className="flex gap-2">
                <FileUploadForm appointmentId={id!} />
              </div>
            </TabsContent>
            <TabsContent value="notes"></TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export { AppointmentDetails };
