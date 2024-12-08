import { TUser } from '@/types/auth.types';

const user1: TUser = {
  avatar: 'https://robohash.org/NicholsonRainvilleJacques',
  prénom: 'Nicholson',
  nom: 'Rainville Jacques',
  email: 'nicholson@crosemont.qc.ca',
};

const user2: TUser = {
  avatar: 'https://robohash.org/AliBenkarrouch',
  prénom: 'Ali',
  nom: 'Benkarrouch',
  email: 'ali@crosemont.qc.ca',
};

const user3: TUser = {
  avatar: 'https://robohash.org/TeddyCabrelEkeuMbouatchi',
  prénom: 'Teddy',
  nom: 'Cabrel Ekeu Mbouatchi',
  email: 'teddy@crosemont.qc.ca',
};

const user4: TUser = {
  avatar: 'https://robohash.org/PhilippeLafrance',
  prénom: 'Philippe',
  nom: 'Lafrance',
  email: 'philippe@crosemont.qc.ca',
};

const FakeTutors = {
  user1,
  user2,
  user3,
  user4,
};

export { FakeTutors };
