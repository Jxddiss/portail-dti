import { getAccessToken } from '@/components/auth/auth.config';
import { CURRENT_API_URL } from '@/dao/constants/api.const';
import { TMessage } from '@/types/appointments.types';
import { HubConnectionBuilder, HubConnection } from '@microsoft/signalr';
import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

enum ChatEvents {
  ReceiveMessageList = 'ReceiveMessageList',
  ReceiveMessage = 'ReceiveMessage',
  ReceiveIsTyping = 'ReceiveIsTyping',
  OnCall = 'OnCall',
  ReceiveOffer = 'ReceiveOffer',
  ReceiveAnswer = 'ReceiveAnswer',
  ReceiveCandidate = 'ReceiveCandidate',
  DisconnectCall = 'DisconnectCall',
}

enum ChatServerEvents {
  SendMessage = 'SendMessage',
  FetchMessages = 'FetchMessages',
  SendTypingStatus = 'SendTypingStatus',
  Call = 'Call',
  SendOffer = 'SendOffer',
  SendAnswer = 'SendAnswer',
  SendCandidate = 'SendCandidate',
  Disconnect = 'Disconnect',
}

type Props = PropsWithChildren;

type TSocketContext = {
  messages: TMessage[];
  isTyping: boolean;
  sendMessage: (message: string) => void;
  sendTypingStatus: (isTyping: boolean) => void;
  setCurrentAppointmentId: (appointmentId: string) => void;
};

const initialState: TSocketContext = {
  messages: [],
  isTyping: false,
  sendMessage: () => {},
  sendTypingStatus: () => {},
  setCurrentAppointmentId: () => {},
};

const SocketContext = createContext<TSocketContext>(initialState);
const SocketProvider: FC<Props> = ({ children }) => {
  const hubConnection = useSignalR();
  const [messages, setMessages] = useState<TMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [currentAppointmentId, setCurrentAppointmentId] = useState<
    string | null
  >(null);
  const currentAppointmentIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!hubConnection) return;

    hubConnection.on(
      ChatEvents.ReceiveMessageList,
      (messageList: TMessage[], appointementId: string) => {
        console.log('Message list comming', appointementId);
        console.log('currentAppointmentId', currentAppointmentIdRef.current);
        if (appointementId !== currentAppointmentIdRef.current) return;
        console.log('Message list here', appointementId);
        setMessages(messageList);
      }
    );
    hubConnection.on(
      ChatEvents.ReceiveMessage,
      (message: TMessage, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        setMessages((prevMessages) => [...prevMessages, message]);
      }
    );
    hubConnection.on(
      ChatEvents.ReceiveIsTyping,
      (isTyping: boolean, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        setIsTyping(isTyping);
      }
    );
  }, [hubConnection]);

  useEffect(() => {
    currentAppointmentIdRef.current = currentAppointmentId;
    handleConnectionChange();
  }, [currentAppointmentId]);

  const handleConnectionChange = async () => {
    setMessages([]);
    setIsTyping(false);
  };

  const sendMessage = (message: string) => {
    hubConnection?.send(
      ChatServerEvents.SendMessage,
      message,
      currentAppointmentIdRef.current
    );
  };

  const sendTypingStatus = (isTyping: boolean) => {
    hubConnection?.send(
      ChatServerEvents.SendTypingStatus,
      isTyping,
      currentAppointmentIdRef.current
    );
  };

  return (
    <SocketContext.Provider
      value={{
        messages,
        isTyping,
        sendMessage,
        sendTypingStatus,
        setCurrentAppointmentId,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

const useSocket = () => {
  const context = useContext(SocketContext);

  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }

  return context;
};

const useSignalR = () => {
  const [hubConnection, setHubConnection] = useState<HubConnection | null>(
    null
  );

  useEffect(() => {
    startConnection();

    return () => {
      stopConnection();
    };
  }, []);

  const startConnection = async () => {
    const newConnection = new HubConnectionBuilder()
      .withUrl(`${CURRENT_API_URL}/conversation`, {
        headers: {
          Authorization: `Bearer ${getAccessToken()}`,
        },
      })
      .withAutomaticReconnect()
      .build();

    try {
      await hubConnection?.start();
    } catch (error) {
      console.log(error);
    }

    setHubConnection(newConnection);
  };

  const stopConnection = async () => {
    await hubConnection?.stop();
    setHubConnection(null);
  };

  return hubConnection;
};

export { SocketProvider, useSocket, useSignalR, ChatEvents, ChatServerEvents };
