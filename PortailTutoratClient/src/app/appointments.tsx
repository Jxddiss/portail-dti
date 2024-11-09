import { GridLayout } from '@/components/grid/grid-layout';
import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';

const AppointmentsPage = () => {
  return (
    <GridLayout>
      <AppointmentsWidget widthSize='medium' />
      <AppointmentsWidget widthSize='medium' variant='rounded' />
    </GridLayout>
  );
};

export default AppointmentsPage;
