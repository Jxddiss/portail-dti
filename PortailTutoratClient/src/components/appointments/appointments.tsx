import { ComponentProps, FC } from 'react';
import { Calendar } from '../ui/calendar';
import { GridItem } from '../grid/grid-item';

type Props = ComponentProps<typeof GridItem>;

const Appointments: FC<Props> = ({ colSpan = 2, rowSpan = 1 }) => {
  return (
    <GridItem colSpan={colSpan} rowSpan={rowSpan}>
      <Calendar />
    </GridItem>
  );
};

export { Appointments };
