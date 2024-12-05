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

export const schema = z.object({
  subject: z
    .string({ required_error: 'Ce champ est requis' })
    .min(2, {
      message: 'Minimum de 2 caractères',
    })
    .max(50, { message: 'Maximum de 50 caractères' }),
  description: z
    .string()
    .max(500, { message: 'La limite de caractères est de 500' })
    .optional(),
  tutor: z.string({ required_error: 'Veuillez choisir le tuteur' }),
  datetime: z.date().min(new Date(), {
    message: 'Vous ne pouvez avoir une date dans le passé',
  }),
  duration: z.coerce
    .number({ invalid_type_error: 'Doit être un nombre valide' })
    .gt(0, 'Doit être supérieur à 0')
    .lte(120, 'Ne peut pas dépasser 120 minutes (2 heures)'),
});

type Props = TForm & {};

const AppointmentForm: FC<Props> = () => {
  const { user } = useAuthentication();

  const { data: tutors } = useGetUsersByRole(Role.Tutor);
  const createAppointment = useCreateAppointment();
  const { toast } = useToast();
  const navigate = useNavigate();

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
        title: 'La rencontre a été créé avec succès',
        description:
          'Votre rencontre a bien été enregistrer, en attente de confirmation du tuteur',
      });
      navigate(`${absoluteRoutes.appointments}${createdAppointment.id}`);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-8 p-2 md:p-0 w-full max-w-lg'
      >
        <Typography variant='display' className=' text-center'>
          Demander un rendez-vous
        </Typography>
        <FormField
          control={form.control}
          name='subject'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sujet</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  maxLength={100}
                  placeholder="Besoin d'aide en..."
                />
              </FormControl>
              <FormDescription>Le sujet de la rencontre</FormDescription>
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
                Description{' '}
                <Typography variant='muted' size='xsmall'>
                  (optionel)
                </Typography>
              </FormLabel>
              <FormControl>
                <Textarea {...field} maxLength={500} />
              </FormControl>
              <FormDescription>
                Une bref description du but de la rencontre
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
              <FormLabel>Tuteur</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder='Choisir le tuteur' />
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
              <FormLabel>Date et heure</FormLabel>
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
              <FormLabel>Durée en minutes</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>
                La durée souhaitée pour la rencontre
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type='submit'>Soumettre</Button>
      </form>
    </Form>
  );
};

export { AppointmentForm };
