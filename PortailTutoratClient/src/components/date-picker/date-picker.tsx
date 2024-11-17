import { useLocale } from '@/hooks/use-locale';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { FC } from 'react';
import { Calendar } from '../ui/calendar';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

type Props = { date: Date; onDateChanged?: (date: Date) => void };
const DatePicker: FC<Props> = ({ date, onDateChanged }) => {
  const locale = useLocale();

  const handleSelectedDate = (date: Date | undefined) => {
    if (!date) return;

    onDateChanged?.(date);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant={'outline'} className='w-full sm:w-60 justify-between'>
          {format(date, 'PPP', { locale })}
          <CalendarIcon className=' opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <Calendar mode='single' selected={date} onSelect={handleSelectedDate} />
      </PopoverContent>
    </Popover>
  );
};

export { DatePicker };
