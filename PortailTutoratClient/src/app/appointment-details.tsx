import { AppointmentDetails } from '@/components/appointments/appointment-details';
import { Typography } from '@/components/typography/typography';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import AppointementConversation from './appointement-conversation';
import { useAppointmentPermissions } from '@/hooks/use-appointments';
import { StringParam, useQueryParam } from 'use-query-params';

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
      className="rounded-sm h-full flex flex-col"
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
        <TabsContent value="chat" className="h-full">
          <AppointementConversation {...appointment} />
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default AppointmentDetailsPage;
