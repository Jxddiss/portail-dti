import {
  ComponentProps,
  FC,
  MouseEventHandler,
  PropsWithChildren,
} from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';
import { Button } from '../ui/button';
import { useTranslation } from 'react-i18next';

type Props = PropsWithChildren & {
  onConfirm?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  onCancel?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  title?: string;
  description?: string;
};

const ConfirmDialog: FC<Props> = ({
  onConfirm,
  onCancel,
  title,
  description,
  children,
}) => {
  const { t } = useTranslation();

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {children ?? (
          <Button variant={'destructive'}>
            {t('confirmDialog.cancelBtn')}
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {title ?? t('confirmDialog.title')}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description ?? t('confirmDialog.description')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>
            {t('confirmDialog.cancelBtn')}
          </AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>
            {t('confirmDialog.confirmBtn')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export { ConfirmDialog };
