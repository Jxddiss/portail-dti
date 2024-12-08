import { AppointmentDetails } from '@/components/appointments/appointment-details';
import { Typography } from '@/components/typography/typography';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import AppointementConversation from '../components/conversation/appointement-conversation';

const TutorAppointmentDetailsPage = () => {
  const { id } = useParams();

  const { data: appointment } = useGetAppointmentById(id ?? '-1');

  const { t } = useTranslation();

  if (!appointment) return '';

  return (
    <Tabs defaultValue="details" className="rounded-sm h-full flex flex-col">
      <TabsList className="grid w-72 grid-cols-2 mb-2">
        <TabsTrigger value="details" className="flex items-center gap-2">
          <Typography>{t('appointment.detailsTab')}</Typography>
        </TabsTrigger>
        <TabsTrigger value="chat">{t('appointment.chatTab')}</TabsTrigger>
      </TabsList>
      <div className="grow">
        <TabsContent value="details" className="">
          <AppointmentDetails {...appointment} />
        </TabsContent>
        <TabsContent value="chat" className="min-h-full h-0 w-full">
          <AppointementConversation {...appointment} />
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default TutorAppointmentDetailsPage;
