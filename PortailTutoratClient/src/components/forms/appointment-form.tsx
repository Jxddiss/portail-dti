import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FC, useEffect } from 'react';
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

export const schema = z.object({
  subject: z.string().min(2, {
    message: 'Un erreur est survenue',
  }),
  course: z.string({ required_error: 'Veuillez choisir le cours concerné' }),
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

const AppointmentForm: FC<Props> = ({ onSubmitSuccess }) => {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      subject: '',
      datetime: new Date(),
    },
  });

  const onSubmit = (values: z.infer<typeof schema>) => {
    console.log(values);
  };

  useEffect(() => {
    if (form.formState.isSubmitSuccessful) {
      form.reset(undefined, { keepErrors: false, keepTouched: false });
      onSubmitSuccess?.();
    }
  }, [form.formState]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className=' space-y-8 max-w-xl p-2 md:p-0'
      >
        <FormField
          control={form.control}
          name='subject'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sujet</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>Le sujet de la rencontre</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='course'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cours</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder='Choisir le cours concerné' />
                  </SelectTrigger>
                </FormControl>
                <FormMessage />
                <SelectContent>
                  <SelectItem value='idCours1'>Cours 1</SelectItem>
                  <SelectItem value='idCours2'>Cours 2</SelectItem>
                  <SelectItem value='idCours3'>Cours 3</SelectItem>
                </SelectContent>
              </Select>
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
                  <SelectItem value='idTuteur1'>Tuteur 1</SelectItem>
                  <SelectItem value='idTuteur2'>Tuteur 2</SelectItem>
                  <SelectItem value='idTuteur3'>Tuteur 3</SelectItem>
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
        <Button type='submit'>Submit</Button>
      </form>
    </Form>
  );
};

export { AppointmentForm };
