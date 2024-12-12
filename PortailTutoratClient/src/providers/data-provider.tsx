import { AppointmentRepositoryImplAxios } from '@/dao/axios/AppointmentRepositoryImplAxios';
import { CommentRepositoryImplAxios } from '@/dao/axios/CommentRepositoryImplAxios';
import { FileRepositoryImplAxios } from '@/dao/axios/FileRepositoryImplAxios';
import { UserRepositoryImplAxios } from '@/dao/axios/UserRepositoryImplAxios';
import { AppointmentService } from '@/services/AppointmentService';
import { CommentService } from '@/services/CommentService';
import { FileService } from '@/services/FileService';
import { UserService } from '@/services/UserService';
import { createContext, FC, PropsWithChildren, useContext } from 'react';

type DataProviderProps = PropsWithChildren;

type DataProviderState = {
  userService: UserService;
  appointmentService: AppointmentService;
  fileService: FileService;
  commentService: CommentService;
};

const initialState: DataProviderState = {
  userService: new UserService(new UserRepositoryImplAxios()),
  appointmentService: new AppointmentService(
    new AppointmentRepositoryImplAxios()
  ),
  fileService: new FileService(new FileRepositoryImplAxios()),
  commentService: new CommentService(new CommentRepositoryImplAxios()),
};

const DataProviderContext = createContext<DataProviderState>(initialState);

const DataProvider: FC<DataProviderProps> = ({ children, ...props }) => {
  const value: DataProviderState = {
    userService: initialState.userService,
    appointmentService: initialState.appointmentService,
    fileService: initialState.fileService,
    commentService: initialState.commentService,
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
