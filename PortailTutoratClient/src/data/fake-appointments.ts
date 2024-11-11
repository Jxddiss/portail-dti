import { FakeTutors } from './fake-users';
import { startOfWeek, addDays, set, isSameDay } from 'date-fns';

const tutors = [
  FakeTutors.user1,
  FakeTutors.user2,
  FakeTutors.user3,
  FakeTutors.user4,
];

const courses = [
  'Programmation 1',
  'App. Native 2',
  'Programmation 2',
  'App. Web 1',
  'Programmation 3',
  'App. Mobile 1',
  'Base de Données 1',
  'App. Web 2',
  'Algorithmique',
  'App. Mobile 2',
  'Sécurité Informatique',
  'Structures de Données',
  'Développement Backend',
  'Développement Frontend',
  'App. Native 1',
];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateFakeAppointments(
  weekOffset = 0,
  specificDate: Date | undefined = undefined
) {
  const fakeAppointments = [];
  const startOfTargetWeek = addDays(
    startOfWeek(new Date(), { weekStartsOn: 1 }),
    weekOffset * 7
  );

  for (let i = 0; i < 7; i++) {
    const appointmentDate = addDays(startOfTargetWeek, i);

    if (specificDate && !isSameDay(appointmentDate, specificDate)) {
      continue;
    }

    const numAppointments = getRandomInt(1, 10);

    for (let j = 0; j < numAppointments; j++) {
      const randomHour = getRandomInt(8, 18);
      const randomMinute = getRandomInt(0, 1) * 30;
      const randomTutor = tutors[getRandomInt(0, tutors.length - 1)];
      const randomDuration = getRandomInt(1, 4) * 30;
      const randomCourse = courses[getRandomInt(0, courses.length - 1)];

      const appointment = {
        user: randomTutor,
        course: randomCourse,
        datetime: set(appointmentDate, {
          hours: randomHour,
          minutes: randomMinute,
          seconds: 0,
          milliseconds: 0,
        }),
        duration: randomDuration,
      };

      fakeAppointments.push(appointment);
    }

    if (specificDate) break;
  }

  return fakeAppointments.sort(
    (a, b) => a.datetime.getTime() - b.datetime.getTime()
  );
}

export { generateFakeAppointments };
