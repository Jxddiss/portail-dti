import { FC } from 'react';
import { File } from './file';
import { TFile } from '@/types/files.types';

type Props = {
  files: TFile[];
};

const FilesViewer: FC<Props> = ({ files, ...props }) => {
  return (
    <div className='flex gap-2 flex-wrap' {...props}>
      {files.map(({ name, date }, i) => (
        <File key={i} filename={name} date={date} />
      ))}
    </div>
  );
};

export { FilesViewer };
