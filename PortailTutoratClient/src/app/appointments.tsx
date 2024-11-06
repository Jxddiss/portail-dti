import { GridLayout } from '@/components/grid/grid-layout';
import { Page } from '@/components/page/page';
import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';

const AppointmentsPage = () => {
  return (
    <Page>
      <GridLayout>
        <AppointmentsWidget widthSize='medium' />
        <AppointmentsWidget widthSize='medium' variant='rounded' />
      </GridLayout>
    </Page>
  );
};

export default AppointmentsPage;
