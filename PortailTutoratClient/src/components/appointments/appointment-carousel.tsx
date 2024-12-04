import { ComponentProps, FC } from 'react';
import { DatePicker } from '../date-picker/date-picker';
import { endOfDay, startOfDay } from 'date-fns';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import { Widget } from '../widgets/widget';
import { cn } from '@/lib/utils';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { AppointmentDetails } from './appointment-details';

type PropsCarousel = ComponentProps<typeof Widget> &
  ComponentProps<typeof DatePicker> & {
    date: Date;
    defaultSelected?: string;
  };

const AppointmentCarousel: FC<PropsCarousel> = ({
  date,
  onDateChanged,
  defaultSelected,
  className,
  ...props
}) => {
  const { data: appointments } = useGetAppointments({
    startDate: startOfDay(date),
    endDate: endOfDay(date),
  });

  const defaultIndex =
    appointments.findIndex((a) => a.id === defaultSelected) ?? 0;

  return (
    <Widget
      className={cn('flex flex-col items-center gap-4', className)}
      {...props}
    >
      <DatePicker date={date} onDateChanged={onDateChanged} />
      {appointments.length > 0 ? (
        <Carousel
          className='w-0 min-w-full'
          opts={{ startIndex: defaultIndex }}
        >
          <CarouselContent>
            {appointments.map((a, i) => (
              <CarouselItem key={i}>
                <AppointmentDetails {...a} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselNext className='top-12 md:top-16 right-0 sm:right-4' />
          <CarouselPrevious className='top-12 md:top-16 left-0 sm:left-4' />
        </Carousel>
      ) : (
        'Aucun rendez-vous'
      )}
    </Widget>
  );
};

export { AppointmentCarousel };
