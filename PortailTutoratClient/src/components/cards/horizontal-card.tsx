import { ComponentProps, FC } from 'react';
import { Card } from '../ui/card';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Typography } from '../typography/typography';
import { Separator } from '../ui/separator';
import { LucideIcon } from 'lucide-react';

type Props = ComponentProps<typeof Card> & {
  nameLabel: string;
  nameSubLabel?: string;
  courseLabel: string;
  courseSubLabel?: string;
  avatar?: string;
  icon?: LucideIcon;
};

const HorizontalCard: FC<Props> = ({
  nameLabel,
  nameSubLabel,
  courseLabel,
  courseSubLabel,
  avatar,
  icon: Icon,
  className,
  ...props
}) => {
  return (
    <Card
      className={cn(
        'h-14 flex overflow-hidden items-center bg-secondary flex-shrink-0 cursor-pointer hover:bg-secondary/50 hover:border-border/50',
        className
      )}
      {...props}
    >
      <span className='min-w-2 h-full bg-primary' />
      <div className='flex flex-grow h-full p-2 items-center gap-4'>
        {avatar && (
          <Avatar className='h-8 w-8'>
            <AvatarImage src={avatar} />
            <AvatarFallback>{nameLabel}</AvatarFallback>
          </Avatar>
        )}
        <div className='flex flex-col basis-full'>
          <Typography className='line-clamp-1'>{nameLabel}</Typography>
          {nameSubLabel && (
            <Typography variant='muted' size='small' className='line-clamp-1'>
              {nameSubLabel}
            </Typography>
          )}
        </div>
        <Separator orientation='vertical' />
        <div className='flex flex-col basis-full'>
          <Typography className=' line-clamp-1'>{courseLabel}</Typography>
          {courseSubLabel && (
            <Typography variant='muted' size='small' className='line-clamp-1'>
              {courseSubLabel}
            </Typography>
          )}
        </div>
        {Icon && <Icon className='min-w-4' />}
      </div>
    </Card>
  );
};

export { HorizontalCard };
