import { FC } from 'react';
import { Route, Routes } from 'react-router-dom';
import { routes } from './routes.data';
import HomePage from '@/app/home';
import AppointmentsPage from '@/app/appointments';
import HoursPage from '@/app/hours';
import TutorCenterPage from '@/app/tutor-center';
import TutorRequestsPage from '@/app/tutor-requests';
import HelpPage from '@/app/help';
import AppointmentCreationPage from '@/app/appointment-creation';
import AppointmentDetailsPage from '@/app/appointment-details';
import TutorAppointmentsPage from '@/app/tutor-appointments';
import TutorAppointmentDetailsPage from '@/app/tutor-appointment-details';
import AppointementConversation from '@/app/appointement-conversation';

type Props = {};

const Router: FC<Props> = () => {
  return (
    <Routes>
      <Route path="/oauth/callback" element={<HomePage />} />
      <Route path={routes.home.url} element={<HomePage />} />
      <Route path={routes.mySpace.url}>
        <Route path="" element={<HomePage />} />
        <Route path={`${routes.appointments.url}`}>
          <Route path="" element={<AppointmentsPage />} />
          <Route path={`:id`} element={<AppointmentDetailsPage />} />
          <Route
            path={`:id/conversation`}
            element={<AppointementConversation />}
          />
          <Route
            path={`${routes.appointmentsCreation.url}`}
            element={<AppointmentCreationPage />}
          />
        </Route>
      </Route>

      <Route path={routes.tutor.url}>
        <Route path="" element={<TutorCenterPage />} />
        <Route path={routes.hours.url} element={<HoursPage />} />
        <Route path={routes.requests.url} element={<TutorRequestsPage />} />
        <Route path={routes.appointments.url}>
          <Route path="" element={<TutorAppointmentsPage />} />
          <Route path={`:id`} element={<TutorAppointmentDetailsPage />} />
        </Route>
      </Route>
      <Route path={routes.help.url} element={<HelpPage />} />
    </Routes>
  );
};

export { Router };
