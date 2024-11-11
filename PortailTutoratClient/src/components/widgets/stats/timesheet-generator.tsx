import { StatsPdfDocument } from '@/components/widgets/stats/stats-pdf-document';
import { Button } from '@/components/ui/button';
import { pdf, usePDF } from '@react-pdf/renderer';
import { Timer } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TAppointment } from '../appointments/appointments.types';
import { FC, useEffect, useState } from 'react';
import { useAuthentication } from '@/components/auth/use-authentication';

type Props = {
  date: Date;
  appointments: TAppointment[];
  totalStudents: number;
  totalHours: number;
};

const TimesheetGenerator: FC<Props> = ({ ...props }) => {
  const [disabled, setDisabled] = useState(false);
  const { user } = useAuthentication();
  const { t } = useTranslation();

  const handleDownload = async () => {
    setDisabled(true);
    const blob = await pdf(
      <StatsPdfDocument {...props} user={user!} />
    ).toBlob();

    if (!blob) {
      console.log('Error when trying to download timesheet');
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.download = `${t('statsWidget.generatedFilename', {
      date: props.date,
    })}.pdf`;
    link.click();
    URL.revokeObjectURL(url);

    setDisabled(false);
  };

  return (
    <Button onClick={handleDownload} disabled={disabled}>
      <Timer />
      {t('statsWidget.generateButton')}
    </Button>
  );
};

export { TimesheetGenerator };
