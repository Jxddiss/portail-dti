import { Typography } from '@/components/typography/typography';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { TAppointment } from '@/types/appointments.types';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { addMinutes, format } from 'date-fns';
import { FC } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { FilesViewer } from '../files/files-viewer';
import { Button } from '../ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../ui/tooltip';
import { AppointmentStatus } from '@/enums/appointments';

type Props = TAppointment;

const AppointmentDetails: FC<Props> = ({
  tutor,
  datetime,
  duration,
  subject,
  description,
  status,
  files = [],
  ...props
}) => {
  const locale = useLocale();

  return (
    <div className='rounded-sm space-y-4 @container' {...props}>
      <div className='bg-accent rounded-lg p-8 space-y-8'>
        <div className='flex justify-between gap-8 items-center flex-wrap'>
          <div className='flex gap-8 items-center'>
            <Avatar className='w-24 h-24'>
              <AvatarImage src={tutor.avatar} className='bg-background' />
            </Avatar>
            <div>
              <Typography variant='title'>
                {tutor.prénom} {tutor.nom}
              </Typography>
              <Typography>{tutor.email}</Typography>
            </div>
          </div>
          <div className=' text-right'>
            <Typography variant='title'>
              {format(datetime, "h'h'mm - ", { locale: locale })}
              {format(addMinutes(datetime, duration), 'h:mm a', {
                locale: locale,
              })}
            </Typography>
            <Typography>
              {format(datetime, 'PPP', { locale: locale })}
            </Typography>
          </div>
        </div>
        {status == AppointmentStatus.Accepted && (
          <div>
            <Button
              disabled={
                new Date().getTime() < new Date(datetime).getTime() ||
                new Date().getTime() >
                  addMinutes(new Date(datetime), duration).getTime()
              }
            >
              Rejoindre la rencontre
            </Button>
          </div>
        )}
      </div>

      <div className='grid grid-cols-1 gap-4 @4xl:grid-cols-2'>
        <div className='space-y-4'>
          <Typography variant='title' size='large'>
            {subject}
          </Typography>
          <div className='w-full'>
            <Typography variant='muted' size='small'>
              Description de la rencontre
            </Typography>
            {description ? (
              <Typography>{description}</Typography>
            ) : (
              <Typography variant='muted'>Aucune description</Typography>
            )}
          </div>
        </div>

        <Tabs defaultValue='files' className='rounded-sm'>
          <TabsList className='grid w-72 grid-cols-2 mb-2'>
            <TabsTrigger value='files' className='flex items-center gap-2'>
              <Typography>Fichiers</Typography>
              <Badge className='p-1 h-5 aspect-square rounded-full border-none flex justify-center items-center leading-none'>
                {files.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value='notes'>Notes</TabsTrigger>
          </TabsList>
          <Separator />
          <div className='bg-accent'>
            <TabsContent value='files'>
              <FilesViewer files={files} />
            </TabsContent>
            <TabsContent value='notes'></TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export { AppointmentDetails };
