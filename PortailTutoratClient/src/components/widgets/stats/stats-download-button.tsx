import { StatsPdfDocument } from '@/components/widgets/stats/stats-pdf-document';
import { Button } from '@/components/ui/button';
import { usePDF } from '@react-pdf/renderer';
import { Timer } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TAppointment } from '../appointments/appointments.types';
import { FC, useEffect } from 'react';

type Props = {
  date: Date;
  appointments: TAppointment[];
  totalStudents: number;
  totalHours: number;
};

const StatsDownloadButton: FC<Props> = ({ ...props }) => {
  const { t, i18n } = useTranslation();

  const [instance, updateInstance] = usePDF({
    document: <StatsPdfDocument {...props} />,
  });

  const handleDownload = () => {
    if (instance.blob) {
      const url = URL.createObjectURL(instance.blob);
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.download = `${t('statsWidget.generatedFilename', {
        date: props.date,
      })}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    updateInstance(<StatsPdfDocument {...props} />);
  }, [props.date, i18n.language]);

  return (
    <Button onClick={handleDownload} disabled={instance.loading}>
      <Timer />
      {t('statsWidget.generateButton')}
    </Button>
  );
};

export default StatsDownloadButton;
