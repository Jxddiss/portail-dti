import { AppointmentRepositoryImplAxios } from '@/dao/axios/AppointmentRepositoryImplAxios';
import { AppointmentRepositoryImplMock } from '@/dao/mock/AppointmentRepositoryImplMock';
import { UserRepositoryImplMock } from '@/dao/mock/UserRepositoryImplMock';
import { AppointmentService } from '@/services/AppointmentService';
import { UserService } from '@/services/UserService';
import { createContext, FC, PropsWithChildren, useContext } from 'react';

type DataProviderProps = PropsWithChildren;

type DataProviderState = {
  userService: UserService;
  appointmentService: AppointmentService;
};

const initialState: DataProviderState = {
  userService: new UserService(new UserRepositoryImplMock()),
  appointmentService: new AppointmentService(
    new AppointmentRepositoryImplAxios()
  ),
};

const DataProviderContext = createContext<DataProviderState>(initialState);

const DataProvider: FC<DataProviderProps> = ({ children, ...props }) => {
  const value: DataProviderState = {
    userService: initialState.userService,
    appointmentService: initialState.appointmentService,
  };

  return (
    <DataProviderContext.Provider {...props} value={value}>
      {children}
    </DataProviderContext.Provider>
  );
};

const useData = () => {
  const context = useContext(DataProviderContext);

  if (context === undefined)
    throw new Error('useData must be used within a DataProvider');

  return context;
};

export { DataProvider, useData };
