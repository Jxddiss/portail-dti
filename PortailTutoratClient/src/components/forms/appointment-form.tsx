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
import { useCreateAppointment } from '@/dao/hooks/use-appointments';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { absoluteRoutes } from '../router/routes.data';
import { Textarea } from '../ui/textarea';
import { Typography } from '../typography/typography';
import { i18nKey } from '@/i18n/utils';
import { useTranslation } from 'react-i18next';

export const schema = z.object({
  subject: z
    .string({
      required_error: i18nKey('appointmentCreationForm.requiredField'),
    })
    .min(2, {
      message: i18nKey('appointmentCreationForm.minCharSubject'),
    })
    .max(50, { message: i18nKey('appointmentCreationForm.maxCharSubject') }),
  description: z
    .string()
    .max(500, { message: i18nKey('appointmentCreationForm.descriptionLimit') })
    .optional(),
  tutor: z.string({
    required_error: i18nKey('appointmentCreationForm.requiredField'),
  }),
  datetime: z.date().min(new Date(), {
    message: i18nKey('appointmentCreationForm.passedDatetime'),
  }),
  duration: z.coerce
    .number({
      invalid_type_error: i18nKey(
        'appointmentCreationForm.durationInvalidNumber'
      ),
    })
    .gt(0, i18nKey('appointmentCreationForm.durationGreaterThan'))
    .lte(120, i18nKey('appointmentCreationForm.durationLessThan')),
});

type Props = TForm & {};

const AppointmentForm: FC<Props> = () => {
  const { user } = useAuthentication();

  const { data: tutors } = useGetUsersByRole(Role.Tutor);
  const createAppointment = useCreateAppointment();
  const { toast } = useToast();
  const navigate = useNavigate();

  const { t } = useTranslation();

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      subject: '',
      datetime: new Date(),
      duration: 0,
    },
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    const tutor = tutors.find((t) => t.id == values.tutor);

    if (!tutor) return 'Problème de sélection du tuteur';

    const appointment: TAppointment = {
      tutor: tutor,
      tutored: user!,
      subject: values.subject,
      description: values.description,
      datetime: new Date(values.datetime.toISOString()),
      duration: values.duration,
      status: AppointmentStatus.Pending,
      files: [],
    };
    const createdAppointment = await createAppointment.mutateAsync(appointment);

    if (createdAppointment) {
      toast({
        title: t('appointmentCreationForm.creationSuccess'),
        description: t('appointmentCreationForm.creationSuccessDescription'),
      });
      navigate(`${absoluteRoutes.appointments}/${createdAppointment.id}`);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-8 p-2 md:p-0 w-full max-w-lg'
      >
        <Typography variant='display' className=' text-center'>
          {t('appointmentCreationForm.title')}
        </Typography>
        <FormField
          control={form.control}
          name='subject'
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('appointmentCreationForm.subjectLabel')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  maxLength={100}
                  placeholder={t('appointmentCreationForm.subjectPlaceholder')}
                />
              </FormControl>
              <FormDescription>
                {t('appointmentCreationForm.subjectDescription')}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='description'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='flex items-center gap-1'>
                {t('appointmentCreationForm.descriptionLabel')}
                <Typography tag='span' variant='muted' size='xsmall'>
                  {t('appointmentCreationForm.descriptionOptionalLabel')}
                </Typography>
              </FormLabel>
              <FormControl>
                <Textarea {...field} maxLength={500} />
              </FormControl>
              <FormDescription>
                {t('appointmentCreationForm.descriptionDescription')}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='tutor'
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('appointmentCreationForm.tutorLabel')}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue
                      placeholder={t(
                        'appointmentCreationForm.tutorPlaceholder'
                      )}
                    />
                  </SelectTrigger>
                </FormControl>
                <FormMessage />
                <SelectContent>
                  {tutors.map((t) => (
                    <SelectItem key={t.id} value={t.id ?? ''}>
                      {t.prénom} {t.nom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='datetime'
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {t('appointmentCreationForm.datetimeLabel')}
              </FormLabel>
              <FormControl>
                <DateTimePicker
                  date={field.value}
                  setDate={field.onChange}
                  className='flex'
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='duration'
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {t('appointmentCreationForm.durationLabel')}
              </FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>
                {t('appointmentCreationForm.durationDescription')}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type='submit'>{t('appointmentCreationForm.submitBtn')}</Button>
      </form>
    </Form>
  );
};

export { AppointmentForm };
