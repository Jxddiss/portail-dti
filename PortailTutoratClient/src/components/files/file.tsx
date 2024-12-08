import { Typography } from '@/components/typography/typography';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/use-locale';
import { TFile } from '@/types/files.types';
import { format } from 'date-fns';
import { Download, FolderArchive } from 'lucide-react';
import { FC } from 'react';
import { Link } from 'react-router-dom';

type Props = TFile;

const File: FC<Props> = ({ name, date, src, ...props }) => {
  const locale = useLocale();

  return (
    <div
      className="h-32 w-32 rounded-md overflow-hidden flex flex-col shadow-md"
      {...props}
    >
      <div className="h-20 w-full bg-primary/20 flex items-center justify-center relative">
        <img
          src={src}
          className="absolute left-0 right-0 bottom-0 top-0 object-cover h-20 w-full"
        />
        <span>
          <FolderArchive className="h-12 w-12 text-foreground/50" />
        </span>
        <Button
          asChild
          variant={'ghost'}
          size={'smIcon'}
          className="absolute top-1 right-1 text-foreground/50"
        >
          <Link to={src} download={true} target="_blank">
            <Download className="h-4 w-4 " />
          </Link>
        </Button>
      </div>
      <div className="h-12 bg-background p-1">
        <Typography variant="label" size="xsmall" className=" line-clamp-1">
          {name}
        </Typography>
        <Typography variant="muted" size="xsmall">
          {format(date, 'PPP', { locale })}
        </Typography>
      </div>
    </div>
  );
};

export { File };
