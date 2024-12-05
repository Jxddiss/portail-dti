import { Typography } from '@/components/typography/typography';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/use-locale';
import { format } from 'date-fns';
import { Download, FolderArchive } from 'lucide-react';
import { FC } from 'react';

type Props = {
  filename: string;
  date: Date;
};

const File: FC<Props> = ({ filename, date, ...props }) => {
  const locale = useLocale();

  return (
    <div
      className='h-32 w-32 rounded-md overflow-hidden flex flex-col shadow-md'
      {...props}
    >
      <div className='h-20 w-full bg-primary/20 flex items-center justify-center relative'>
        <span>
          <FolderArchive className='h-12 w-12 text-foreground/50' />
        </span>
        <Button
          variant={'ghost'}
          size={'smIcon'}
          className='absolute top-1 right-1 text-foreground/50'
        >
          <Download className='h-4 w-4 ' />
        </Button>
      </div>
      <div className='h-12 bg-background p-1'>
        <Typography variant='label' size='xsmall' className=' line-clamp-1'>
          {filename}
        </Typography>
        <Typography variant='muted' size='xsmall'>
          {format(date, 'PPP', { locale })}
        </Typography>
      </div>
    </div>
  );
};

export { File };
