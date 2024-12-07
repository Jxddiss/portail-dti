import * as React from 'react';
import { add, format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { TimePicker } from './time-picker';
import { useLocale } from '@/hooks/use-locale';
import { useTranslation } from 'react-i18next';

type Props = {
  date: Date;
  setDate: (date: Date | undefined) => void;
  className?: string;
};

export const DateTimePicker: React.FC<Props> = ({
  date,
  setDate,
  className,
}) => {
  /**
   * carry over the current time when a user clicks a new day
   * instead of resetting to 00:00
   */
  const handleSelect = (newDay: Date | undefined) => {
    if (!newDay) return;
    if (!date) {
      setDate(newDay);
      return;
    }
    const diff = newDay.getTime() - date.getTime();
    const diffInDays = diff / (1000 * 60 * 60 * 24);
    const newDateFull = add(date, { days: Math.ceil(diffInDays) });
    setDate(newDateFull);
  };

  const locale = useLocale();
  const { t } = useTranslation();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          className={cn(
            'w-[280px] justify-start text-left font-normal',
            !date && 'text-muted-foreground',
            className
          )}
        >
          <CalendarIcon className='mr-2 h-4 w-4' />
          {date ? (
            format(date, 'PPP h:mm a', { locale: locale })
          ) : (
            <span>{t('datetimePicker.label')}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-auto'>
        <Calendar
          mode='single'
          selected={date}
          onSelect={(d) => handleSelect(d)}
          initialFocus
        />
        <div className='p-3 border-t border-border'>
          <TimePicker setDate={setDate} date={date} />
        </div>
      </PopoverContent>
    </Popover>
  );
};
