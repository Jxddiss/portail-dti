import { FC } from 'react';
import { Route, Routes } from 'react-router-dom';
import { routes } from './routes.data';
import HomePage from '@/app/home';
import AppointmentsPage from '@/app/appointments';
import HoursPage from '@/app/hours';
import TutorCenterPage from '@/app/tutor-center';
import TutorRequestsPage from '@/app/tutor-requests';
import HelpPage from '@/app/help';

type Props = {};

const Router: FC<Props> = () => {
  return (
    <Routes>
      <Route path={routes.home} element={<HomePage />} />
      <Route path={routes.appointments} element={<AppointmentsPage />} />
      <Route path={routes.hours} element={<HoursPage />} />
      <Route path={routes.tutor} element={<TutorCenterPage />} />
      <Route path={routes.requests} element={<TutorRequestsPage />} />
      <Route path={routes.help} element={<HelpPage />} />
    </Routes>
  );
};

export { Router };
