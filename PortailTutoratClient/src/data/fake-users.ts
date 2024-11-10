import { TUser } from '@/components/auth/auth.types';

const user1: TUser = {
  avatar: 'https://robohash.org/NicholsonRainvilleJacques',
  firstname: 'Nicholson',
  lastname: 'Rainville Jacques',
  email: 'nicholson@crosemont.qc.ca',
  fullname: 'Nicholson Rainville Jacques',
};

const user2: TUser = {
  avatar: 'https://robohash.org/AliBenkarrouch',
  firstname: 'Ali',
  lastname: 'Benkarrouch',
  email: 'ali@crosemont.qc.ca',
  fullname: 'Ali Benkarrouch',
};

const user3: TUser = {
  avatar: 'https://robohash.org/TeddyCabrelEkeuMbouatchi',
  firstname: 'Teddy',
  lastname: 'Cabrel Ekeu Mbouatchi',
  email: 'teddy@crosemont.qc.ca',
  fullname: 'Teddy Cabrel Ekeu Mbouatchi',
};

const user4: TUser = {
  avatar: 'https://robohash.org/PhilippeLafrance',
  firstname: 'Philippe',
  lastname: 'Lafrance',
  email: 'philippe@crosemont.qc.ca',
  fullname: 'Philippe Lafrance',
};

const FakeTutors = {
  user1,
  user2,
  user3,
  user4,
};

export { FakeTutors };
