import { GridLayout } from '@/components/grid/grid-layout';
import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';

const AppointmentsPage = () => {
  return (
    <GridLayout>
      <AppointmentsWidget widthSize='medium' />
      <AppointmentsWidget
        widthSize='xlarge'
        variant='rounded'
        className='bg-accent'
      />
    </GridLayout>
  );
};

export default AppointmentsPage;
