import { ComponentProps, FC, useEffect, useState } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { cn } from '@/lib/utils';
import {
  addDays,
  addWeeks,
  endOfWeek,
  startOfToday,
  startOfWeek,
} from 'date-fns';
import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis } from 'recharts';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TAppointment } from '../../../types/appointments.types';
import { TFunction } from 'i18next';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { TUser } from '@/types/auth.types';
import { Badge } from '@/components/ui/badge';
import { TimesheetGenerator } from './timesheet-generator';
import { useData } from '@/providers/data-provider';

const getChartDataForDay = (
  startDate: Date,
  dayIndex: number,
  appointments: TAppointment[],
  t: TFunction<'translation', undefined>
) => {
  let minutes = 0;
  const uniqueStudents = new Set<TUser>();

  appointments.forEach((a) => {
    if (a.datetime.getDay() == dayIndex) {
      minutes += a.duration;
      uniqueStudents.add(a.user);
    }
  });

  const hours = minutes / 60;

  return {
    day: t('statsWidget.day', {
      date: addDays(startDate, dayIndex),
    }),
    hours: hours > 0 ? hours : null,
    students: uniqueStudents.size > 0 ? uniqueStudents.size : null,
  };
};

const getChartData = (
  startDate: Date,
  appointments: TAppointment[],
  t: TFunction<'translation', undefined>
) => {
  const chartData = [];

  for (let i = 0; i < 7; i++) {
    chartData.push(getChartDataForDay(startDate, i, appointments, t));
  }

  return chartData;
};

const getTotalStudents = (appointments: TAppointment[]) => {
  const uniqueStudents = new Set();

  appointments.forEach((appointment) => {
    uniqueStudents.add(appointment.user);
  });

  return uniqueStudents.size;
};

type Props = ComponentProps<typeof Widget> & {
  graphClassnames?: string;
  showGenerateButton?: boolean;
};

const StatsWidget: FC<Props> = ({
  className,
  graphClassnames,
  showGenerateButton = false,
  ...props
}) => {
  const [appointments, setAppointments] = useState<TAppointment[]>([]);
  const [week, setWeek] = useState(0);
  const { t } = useTranslation();
  const { appointmentService } = useData();

  const weekStart = startOfWeek(startOfToday(), { weekStartsOn: 1 });
  const date = addWeeks(weekStart, week);
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 });

  const chartData = getChartData(date, appointments, t);
  const totalStudentsHelped = getTotalStudents(appointments);
  const totalHours = appointments.reduce(
    (d, { duration }) => d + duration / 60,
    0
  );

  const chartConfig = {
    hours: {
      label: t('statsWidget.hours'),
      color: 'hsl(var(--chart-1))',
    },
    students: {
      label: t('statsWidget.studentsHelped'),
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig;

  const getAppointments = async () => {
    console.log(date);

    const { data } = await appointmentService.getAppointmentsFromDates(
      date,
      weekEnd
    );

    console.log(data);
    if (data) setAppointments(data);
  };

  useEffect(() => {
    getAppointments();
  }, [week]);

  return (
    <Widget
      variant='rounded'
      className={cn('@container', className)}
      {...props}
    >
      <div className='flex flex-col justify-center flex-grow gap-4 h-full w-full'>
        <div className='flex flex-col gap-1 justify-between @md:flex-row @md:items-center @md:gap-2'>
          <Typography variant='title'>{t('statsWidget.title')}</Typography>
          <div className='flex items-center gap-1 justify-between'>
            <Button
              variant={'navigation'}
              size={'nav'}
              onClick={() => setWeek((prev) => prev - 1)}
            >
              <ChevronLeft />
            </Button>
            <Typography
              variant='muted'
              size='xsmall'
              className='@md:w-48 text-center'
            >
              {t('statsWidget.currentWeek', { date: date })}
            </Typography>
            <Button
              variant={'navigation'}
              size={'nav'}
              onClick={() => setWeek((prev) => prev + 1)}
              disabled={week >= 0}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>

        <div className='flex flex-col-reverse gap-2 2xl:flex-row 2xl:items-center h-full w-full'>
          <div className='flex gap-8 2xl:gap-4 2xl:flex-col 2xl:min-w-32 2xl:pt-4'>
            <div>
              <Badge className=' bg-chart-1 rounded-sm'>
                {t('statsWidget.hours')}
              </Badge>
              <Typography className=' px-2.5'>{totalHours}</Typography>
            </div>
            <div>
              <Badge className=' bg-chart-2 rounded-sm'>
                {t('statsWidget.studentsHelped')}
              </Badge>
              <Typography className=' px-2.5'>{totalStudentsHelped}</Typography>
            </div>
          </div>
          <Separator orientation={'vertical'} className=' hidden 2xl:flex ' />
          <Separator orientation={'horizontal'} className='flex 2xl:hidden' />
          <ChartContainer config={chartConfig}>
            <ResponsiveContainer
              className={cn('aspect-video 2xl:aspect-auto', graphClassnames)}
            >
              <BarChart data={chartData} margin={{ top: 20 }}>
                <XAxis
                  dataKey={'day'}
                  stroke='#888888'
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar
                  dataKey='hours'
                  fill='var(--color-hours)'
                  radius={[4, 4, 4, 4]}
                >
                  <LabelList
                    position='top'
                    offset={10}
                    className='fill-foreground'
                    fontSize={12}
                  />
                </Bar>
                <Bar
                  dataKey='students'
                  fill='var(--color-students)'
                  radius={[4, 4, 4, 4]}
                >
                  <LabelList
                    position='top'
                    offset={10}
                    className='fill-foreground'
                    fontSize={12}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className='self-end'>
          {showGenerateButton && (
            <TimesheetGenerator
              date={date}
              appointments={appointments}
              totalStudents={totalStudentsHelped}
              totalHours={totalHours}
            />
          )}
        </div>
      </div>
    </Widget>
  );
};

export { StatsWidget };
