import { Typography } from '@/components/typography/typography';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { TAppointment } from '@/types/appointments.types';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { FC } from 'react';
import { FilesViewer } from '../../files/files-viewer';
import { useLocale } from '@/hooks/use-locale';

type Props = TAppointment;

const AppointmentCard: FC<Props> = ({
  tutor,
  datetime,
  subject,
  files = [],
  ...props
}) => {
  const locale = useLocale();

  return (
    <div
      className=' rounded-sm w-full flex flex-col items-center gap-4 sm:p-4'
      {...props}
    >
      <Avatar className='w-20 h-20 flex '>
        <AvatarImage src={tutor.avatar} />
      </Avatar>
      <div className='w-full flex flex-col items-center'>
        <div className='flex gap-2 items-center'>
          <Typography size='large' className='max-w-44 text-right'>
            {tutor.prénom} {tutor.nom}
          </Typography>
          <Separator orientation='vertical' className='h-5' />
          <Typography variant='muted' className='max-w-44 text-left'>
            {tutor.email}
          </Typography>
        </div>
        <div className='flex gap-2 items-center'>
          <Typography variant='muted' className='max-w-44 text-right'>
            {format(datetime, 'PPP', { locale })}
          </Typography>
          <Separator orientation='vertical' className='h-5' />
          <Typography variant='muted' className='max-w-44 text-left'>
            {format(datetime, 'HH:mm', { locale })}
          </Typography>
        </div>
      </div>
      <div className='flex w-full rounded-sm overflow-hidden'>
        <div className='bg-primary py-2 w-24 text-center'>
          <Typography className='text-primary-foreground'>Sujet</Typography>
        </div>
        <div className='bg-secondary flex-grow h-full py-2 px-2'>
          <Typography>{subject}</Typography>
        </div>
      </div>
      <div className='w-full'>
        <Typography variant='title' size='xsmall'>
          Description de la rencontre
        </Typography>
        <Typography>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed labore
          illo cumque magni dicta beatae officia, veritatis sit dignissimos
          ipsam quod repudiandae delectus minima ducimus ullam modi. Laudantium,
          doloremque nostrum.
        </Typography>
      </div>
      <div className='flex w-full rounded-sm overflow-hidden'>
        <div className='bg-primary py-2 w-24 text-center'>
          <Typography className='text-primary-foreground'>Cours</Typography>
        </div>
        <div className='bg-secondary flex-grow h-full py-2 px-2'>
          <Typography>{subject}</Typography>
        </div>
      </div>
      <div className='flex w-full rounded-sm overflow-hidden'>
        <div className='bg-primary py-2 min-w-24 text-center flex justify-center items-center'>
          <Typography className='text-primary-foreground '>
            Enseignant
          </Typography>
        </div>
        <div className='bg-secondary flex-grow h-full py-2 px-2'>
          <Typography>
            {tutor.prénom} {tutor.nom}
          </Typography>
        </div>
      </div>
      <Tabs defaultValue='files' className='w-full bg-secondary rounded-sm p-2'>
        <TabsList className='grid w-72 grid-cols-2 mb-2 p-0'>
          <TabsTrigger value='files' className='flex items-center gap-1'>
            <Typography>Fichiers</Typography>
            <Badge className='p-1 h-5 aspect-square rounded-full border-none flex justify-center items-center leading-none'>
              {files.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value='notes'>Notes</TabsTrigger>
        </TabsList>
        <Separator />
        <TabsContent value='files'>
          <FilesViewer files={files} />
        </TabsContent>
        <TabsContent value='notes'></TabsContent>
      </Tabs>
    </div>
  );
};

export { AppointmentCard };
