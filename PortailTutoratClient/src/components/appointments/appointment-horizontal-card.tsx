import { Typography } from '@/components/typography/typography';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  useAppointmentDatetimeFormatting,
  useAppointmentPermissions,
  useAppointmentUser,
} from '@/hooks/use-appointments';
import { cn } from '@/lib/utils';
import { TAppointment } from '@/types/appointments.types';
import { FC, HTMLAttributes, PropsWithChildren } from 'react';

type Props = PropsWithChildren & HTMLAttributes<HTMLDivElement> & TAppointment;

const AppointmentHorizontalCard: FC<Props> = ({
  children,
  className,
  datetime,
  duration,
  subject,
  ...props
}) => {
  const { user } = useAppointmentUser({ ...props });
  const { date, timeRange } = useAppointmentDatetimeFormatting(
    datetime,
    duration
  );

  const { canJoinAppointment } = useAppointmentPermissions({
    datetime: datetime,
    duration: duration,
    ...props,
  });

  return (
    <div
      className={cn(
        '@container rounded-lg flex overflow-hidden border shadow',
        canJoinAppointment &&
          ' border-chart-2 shadow-chart-2/20 shadow-lg transition-all',
        className
      )}
      {...props}
    >
      <span className="bg-primary w-2 shrink-0" />
      <div className="flex flex-col w-full p-2 gap-2">
        <div className="flex w-full gap-2 flex-col @md:flex-row">
          <div className="flex w-full gap-2 flex-row items-center">
            <Avatar>
              <AvatarImage
                src={user.avatar}
                className=" bg-background"
              ></AvatarImage>
            </Avatar>
            <div>
              <Typography className="line-clamp-1">
                {user.prénom} {user.nom}
              </Typography>
              <Typography
                variant="muted"
                size="small"
                className=" line-clamp-1"
              >
                {subject}
              </Typography>
            </div>
          </div>
          <Separator orientation="vertical" className="hidden @md:block" />
          <Separator orientation="horizontal" className="visible @md:hidden" />
          <div className="w-40 text-left @md:text-right shrink-0">
            <Typography>{timeRange}</Typography>
            <Typography variant="muted" size="small">
              {date}
            </Typography>
          </div>
        </div>
        {children && <div className="self-end flex gap-2">{children}</div>}
      </div>
    </div>
  );
};

export { AppointmentHorizontalCard };
