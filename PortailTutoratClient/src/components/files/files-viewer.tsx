import { FC } from 'react';
import { File } from './file';
import { TFile } from '@/types/files.types';
import { useTranslation } from 'react-i18next';

type Props = {
  files: TFile[];
};

const FilesViewer: FC<Props> = ({ files, ...props }) => {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2 flex-wrap" {...props}>
      {files.length > 0 ? (
        files.map((file, i) => <File key={i} {...file} />)
      ) : (
        <div className="w-full bg-background rounded-lg h-24 flex justify-center items-center">
          {t('fileUploadForm.noFileYet')}
        </div>
      )}
    </div>
  );
};

export { FilesViewer };
