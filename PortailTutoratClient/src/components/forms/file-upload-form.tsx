import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FC, useState } from 'react';
import { TForm } from './form.types';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useCreateAppointmentFiles } from '@/dao/hooks/use-appointments';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from 'react-i18next';
import { allowedTypes } from './file-allowed-types';
import { i18nKey } from '@/i18n/utils';

const fileSizeLimit = 25 * 1024 * 1024;

export const fileUploadSchema = z.object({
  files: z
    .instanceof(FileList)
    .refine((list) => list.length > 0, i18nKey('fileUploadForm.noFileSelected'))
    .refine(
      (list) => list.length <= 5,
      i18nKey('fileUploadForm.maxFileAllowed')
    )
    .transform((list) => Array.from(list))
    .refine(
      (files) =>
        files.every((file) => {
          return allowedTypes[file.type];
        }),
      {
        message: i18nKey('fileUploadForm.invalidType'),
      }
    )
    .refine(
      (files) => {
        const sum = files.reduce((sum, file) => sum + file.size, 0);
        console.log(sum);
        return sum <= fileSizeLimit;
      },
      {
        message: i18nKey('fileUploadForm.maxFileSize'),
      }
    ),
});

type Props = TForm & { appointmentId: string };

const FileUploadForm: FC<Props> = ({ appointmentId }) => {
  const [isUploading, setIsUploading] = useState(false);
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

    setIsUploading(true);

    const formData = new FormData();

    for (var i = 0; i < values.files.length; i++) {
      formData.append('files', values.files[i]);
    }

    await createFiles.mutateAsync({
      appointmentId,
      formData,
    });

    if (createFiles) {
      toast({
        title: t('fileUploadForm.uploadSuccess'),
        description: t('fileUploadForm.uploadSuccessDescription'),
      });
    }

    form.reset();
    setIsUploading(false);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex items-end gap-2 p-2 md:p-0 w-full"
      >
        <FormField
          control={form.control}
          name="files"
          render={({ field: { value, onChange, ...fieldProps } }) => (
            <FormItem className="w-full">
              <FormLabel>{t('fileUploadForm.label')}</FormLabel>
              <FormControl>
                <Input
                  {...fieldProps}
                  type="file"
                  multiple
                  onChange={(event) => onChange(event.target.files)}
                  disabled={isUploading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isUploading}>
          {isUploading
            ? t('fileUploadForm.uploadingBtn')
            : t('fileUploadForm.submitBtn')}
        </Button>
      </form>
    </Form>
  );
};

export { FileUploadForm };
