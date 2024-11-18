import { TAppointment } from '@/types/appointments.types';
import { FakeTutors } from './fake-users';
import {
  addDays,
  set,
  differenceInDays,
  isBefore,
  isAfter,
  isEqual,
  isWithinInterval,
} from 'date-fns';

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

function generateFakeAppointments(startDate: Date, endDate: Date) {
  const fakeAppointments = [];

  const daysDifference = differenceInDays(endDate, startDate) + 1;

  for (let i = 0; i < daysDifference; i++) {
    const appointmentDate = addDays(startDate, i);

    const numAppointments = getRandomInt(1, 10);

    for (let j = 0; j < numAppointments; j++) {
      const randomHour = getRandomInt(8, 18);
      const randomMinute = getRandomInt(0, 1) * 30;
      const randomTutor = tutors[getRandomInt(0, tutors.length - 1)];
      const randomDuration = getRandomInt(1, 4) * 30;
      const randomCourse = courses[getRandomInt(0, courses.length - 1)];

      const appointment = {
        id: crypto.randomUUID(),
        user: randomTutor,
        course: randomCourse,
        subject: 'Fake subject',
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
  }

  return fakeAppointments.sort(
    (a, b) => a.datetime.getTime() - b.datetime.getTime()
  );
}

// Hardcoded mock appointments with dynamic dates
export const generateMockAppointments = (): TAppointment[] => {
  const today = new Date();

  return [
    {
      id: 'a1',
      user: FakeTutors.user1,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, -3),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a2',
      user: FakeTutors.user2,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, -3),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a3',
      user: FakeTutors.user3,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, -3),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a4',
      user: FakeTutors.user4,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, -2),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a5',
      user: FakeTutors.user1,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, -2),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a6',
      user: FakeTutors.user3,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, -2),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a7',
      user: FakeTutors.user2,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, -1),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a8',
      user: FakeTutors.user4,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, -1),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a9',
      user: FakeTutors.user1,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, -1),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a10',
      user: FakeTutors.user2,
      course: courses[4],
      subject: 'Fake subject',
      datetime: today,
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a11',
      user: FakeTutors.user3,
      course: courses[0],
      subject: 'Fake subject',
      datetime: today,
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a12',
      user: FakeTutors.user4,
      course: courses[1],
      subject: 'Fake subject',
      datetime: today,
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a13',
      user: FakeTutors.user1,
      course: courses[2],
      subject: 'Fake subject',
      datetime: today,
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a14',
      user: FakeTutors.user2,
      course: courses[3],
      subject: 'Fake subject',
      datetime: today,
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a15',
      user: FakeTutors.user4,
      course: courses[4],
      subject: 'Fake subject',
      datetime: today,
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a16',
      user: FakeTutors.user1,
      course: courses[0],
      subject: 'Fake subject',
      datetime: today,
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a17',
      user: FakeTutors.user3,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 1),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a18',
      user: FakeTutors.user2,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 1),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a19',
      user: FakeTutors.user4,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 1),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a20',
      user: FakeTutors.user1,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 2),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a21',
      user: FakeTutors.user3,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, 2),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a22',
      user: FakeTutors.user2,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 2),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a23',
      user: FakeTutors.user4,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 2),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a24',
      user: FakeTutors.user1,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 2),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a25',
      user: FakeTutors.user2,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 3),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a26',
      user: FakeTutors.user3,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, 3),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a27',
      user: FakeTutors.user4,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 3),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a28',
      user: FakeTutors.user1,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 3),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a29',
      user: FakeTutors.user2,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 3),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a30',
      user: FakeTutors.user4,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 4),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a31',
      user: FakeTutors.user1,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, 4),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a32',
      user: FakeTutors.user3,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 4),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a33',
      user: FakeTutors.user2,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 4),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a34',
      user: FakeTutors.user4,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 4),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a35',
      user: FakeTutors.user1,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 5),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a36',
      user: FakeTutors.user2,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, 5),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a37',
      user: FakeTutors.user3,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 5),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a38',
      user: FakeTutors.user4,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 5),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a39',
      user: FakeTutors.user1,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 6),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a40',
      user: FakeTutors.user2,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 6),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a41',
      user: FakeTutors.user3,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, 6),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a42',
      user: FakeTutors.user4,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 6),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a43',
      user: FakeTutors.user1,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 6),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a44',
      user: FakeTutors.user2,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a45',
      user: FakeTutors.user3,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a46',
      user: FakeTutors.user4,
      course: courses[0],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a47',
      user: FakeTutors.user1,
      course: courses[1],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 90,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a48',
      user: FakeTutors.user2,
      course: courses[2],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 60,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a49',
      user: FakeTutors.user4,
      course: courses[3],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 30,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
    {
      id: 'a50',
      user: FakeTutors.user3,
      course: courses[4],
      subject: 'Fake subject',
      datetime: addDays(today, 7),
      duration: 45,
      files: [
        { name: 'Nouveau fichier', date: today, src: '' },
        { name: 'Autre fichier', date: today, src: '' },
      ],
    },
  ];
};

const mockAppointments = generateMockAppointments();

const getBetweenDates = (startDate: Date, endDate: Date) => {
  return mockAppointments.filter((appointment) =>
    isWithinInterval(appointment.datetime, { start: startDate, end: endDate })
  );
};

export { mockAppointments, getBetweenDates };
