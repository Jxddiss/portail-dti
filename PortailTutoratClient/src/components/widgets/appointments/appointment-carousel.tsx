import { ComponentProps, FC, useEffect, useState } from 'react';
import { DatePicker } from '../../date-picker/date-picker';
import { useData } from '@/providers/data-provider';
import { endOfDay, startOfDay } from 'date-fns';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../../ui/carousel';
import { AppointmentCard } from './appointment-card';
import { TAppointment } from '@/types/appointments.types';
import { Widget } from '../widget';
import { cn } from '@/lib/utils';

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
  const [appointments, setAppointments] = useState<TAppointment[]>([]);
  const { appointmentService } = useData();

  const defaultIndex =
    appointments.findIndex((a) => a.id === defaultSelected) ?? 0;

  const getAppointments = async () => {
    const { data } = await appointmentService.getAppointmentsFromDates(
      startOfDay(date),
      endOfDay(date)
    );

    setAppointments(data ?? []);
  };

  useEffect(() => {
    getAppointments();
  }, [date]);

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
                <AppointmentCard {...a} />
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
