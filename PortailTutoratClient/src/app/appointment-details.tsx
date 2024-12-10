import { AppointmentDetails } from '@/components/appointments/appointment-details';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useAppointmentPermissions } from '@/hooks/use-appointments';
import { StringParam, useQueryParam } from 'use-query-params';
import AppointementConversation from '../components/conversation/appointement-conversation';

const AppointmentDetailsPage = () => {
  const [tab, setTab] = useQueryParam('tab', StringParam) ?? 'details';
  const { id } = useParams();

  const { data: appointment } = useGetAppointmentById(id ?? '-1');

  const { t } = useTranslation();

  if (!appointment) return '';

  const { canAccessConversation } = useAppointmentPermissions(appointment);

  return (
    <Tabs
      defaultValue="details"
      className="rounded-sm h-full flex flex-col p-2 md:p-0"
      value={tab ?? 'details'}
    >
      <TabsList className="grid w-72 grid-cols-2 mb-2">
        <TabsTrigger
          value="details"
          className="flex items-center gap-2"
          onClick={() => setTab('details')}
        >
          {t('appointment.detailsTab')}
        </TabsTrigger>
        <TabsTrigger
          disabled={!canAccessConversation}
          value="chat"
          onClick={() => setTab('chat')}
        >
          {t('appointment.chatTab')}
        </TabsTrigger>
      </TabsList>
      <div className="h-full">
        <TabsContent value="details">
          <AppointmentDetails {...appointment} />
        </TabsContent>
        <TabsContent value="chat" className="h-[calc(100%-0.5rem)]">
          <AppointementConversation {...appointment} />
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default AppointmentDetailsPage;
