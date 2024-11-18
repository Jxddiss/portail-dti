import { FC, ReactNode, useState } from 'react';
import {
  Dialog,
  DialogHeader,
  DialogTrigger,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '../ui/dialog';
import { TForm } from './form.types';

type Props = {
  trigger: ReactNode;
  title: string;
  description: string;
  form: FC<TForm>;
};

const FormDialog: FC<Props> = ({ trigger, title, description, form: Form }) => {
  const [open, setOpen] = useState(false);

  const handleOnSubmitSuccess = () => {
    setOpen(!open);
  };

  return (
    <Dialog open={open} onOpenChange={() => setOpen(!open)}>
      <DialogTrigger>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
          <Form onSubmitSuccess={handleOnSubmitSuccess} />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export { FormDialog };
