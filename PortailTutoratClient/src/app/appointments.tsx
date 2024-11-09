import { GridLayout } from '@/components/grid/grid-layout';
import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';

const AppointmentsPage = () => {
  return (
    <GridLayout>
      <AppointmentsWidget widthSize='large' showVertical />
      <AppointmentsWidget
        widthSize='large'
        variant='rounded'
        className='bg-accent'
      />
    </GridLayout>
  );
};

export default AppointmentsPage;
