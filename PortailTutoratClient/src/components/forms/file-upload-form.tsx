import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FC } from 'react';
import { TForm } from './form.types';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { DateTimePicker } from '../ui/date-time-picker';
import {
  Select,
  SelectItem,
  SelectValue,
  SelectContent,
  SelectTrigger,
} from '../ui/select';
import { TAppointment } from '@/types/appointments.types';
import { useAuthentication } from '../auth/use-authentication';
import { useGetUsersByRole } from '@/dao/hooks/use-users';
import { AppointmentStatus } from '@/enums/appointments';
import { Role } from '@/enums/roles';
import {
  useCreateAppointment,
  useCreateAppointmentFiles,
} from '@/dao/hooks/use-appointments';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { absoluteRoutes } from '../router/routes.data';
import { Textarea } from '../ui/textarea';
import { Typography } from '../typography/typography';
import { useTranslation } from 'react-i18next';
import { TFile } from '@/types/files.types';

const fileSizeLimit = 20 * 1024 * 1024; // 20MB

export const fileUploadSchema = z.object({
  files: z
    .instanceof(FileList)
    .refine((list) => list.length > 0, 'No files selected')
    .refine((list) => list.length <= 5, 'Maximum 5 files allowed')
    .transform((list) => Array.from(list))
    .refine(
      (files) => {
        const allowedTypes: { [key: string]: boolean } = {
          'image/jpeg': true,
          'image/png': true,
          'application/pdf': true,
          'application/msword': true,
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
            true,
        };
        return files.every((file) => allowedTypes[file.type]);
      },
      { message: 'Invalid file type. Allowed types: JPG, PNG, PDF, DOC, DOCX' }
    )
    .refine(
      (files) => {
        return files.every((file) => file.size <= fileSizeLimit);
      },
      {
        message: 'File size should not exceed 20MB',
      }
    ),
});

type Props = TForm & { appointmentId: string };

const FileUploadForm: FC<Props> = ({ appointmentId }) => {
  const { toast } = useToast();

  const { t } = useTranslation();

  const createFiles = useCreateAppointmentFiles();

  const form = useForm<z.infer<typeof fileUploadSchema>>({
    resolver: zodResolver(fileUploadSchema),
    defaultValues: {
      files: [],
    },
  });

  const onSubmit = async (values: z.infer<typeof fileUploadSchema>) => {
    if (values.files.length <= 0) {
      return;
    }

    const formData = new FormData();

    for (var i = 0; i < values.files.length; i++) {
      formData.append('files', values.files[i]);
    }
    console.log(formData);
    const createdFiles = await createFiles.mutateAsync({
      appointmentId,
      formData,
    });

    if (createFiles) {
      toast({
        title: t('appointmentCreationForm.creationSuccess'),
        description: t('appointmentCreationForm.creationSuccessDescription'),
      });
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 p-2 md:p-0 w-full max-w-lg"
      >
        <FormField
          control={form.control}
          name="files"
          render={({ field: { value, onChange, ...fieldProps } }) => (
            <FormItem>
              <FormLabel>{t('appointmentCreationForm.subjectLabel')}</FormLabel>
              <FormControl>
                <Input
                  {...fieldProps}
                  type="file"
                  multiple
                  onChange={(event) => onChange(event.target.files)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Ajouter</Button>
      </form>
    </Form>
  );
};

export { FileUploadForm };
