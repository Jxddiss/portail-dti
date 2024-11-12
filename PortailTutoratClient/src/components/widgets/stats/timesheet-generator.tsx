import { TimesheetDocument } from '@/components/widgets/stats/timesheet-document';
import { Button } from '@/components/ui/button';
import { pdf } from '@react-pdf/renderer';
import { CheckCircle, Timer } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TAppointment } from '../appointments/appointments.types';
import { FC, useState } from 'react';
import { useAuthentication } from '@/components/auth/use-authentication';
import { useToast } from '@/hooks/use-toast';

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
  const { toast } = useToast();

  const handleDownload = async () => {
    setDisabled(true);
    const blob = await pdf(
      <TimesheetDocument {...props} user={user!} />
    ).toBlob();

    if (!blob) {
      toast({
        variant: 'destructive',
        title: t('statsWidget.generateErrorTitle'),
        description: t('statsWidget.generateErrorDescription'),
      });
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
    toast({
      title: t('statsWidget.generateSuccessTitle'),
      description: t('statsWidget.generateSuccessDescription'),
    });
  };

  return (
    <Button onClick={handleDownload} disabled={disabled}>
      <Timer />
      {t('statsWidget.generateButton')}
    </Button>
  );
};

export { TimesheetGenerator };
