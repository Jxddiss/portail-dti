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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user3,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user2,
      accepted: false,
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
      tutor: FakeTutors.user1,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user2,
      tutored: FakeTutors.user4,
      accepted: false,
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
      tutor: FakeTutors.user4,
      tutored: FakeTutors.user1,
      accepted: false,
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
      tutor: FakeTutors.user3,
      tutored: FakeTutors.user3,
      accepted: false,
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
