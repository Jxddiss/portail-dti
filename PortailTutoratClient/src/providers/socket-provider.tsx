import { getAccessToken } from '@/components/auth/auth.config';
import { CURRENT_API_URL } from '@/dao/constants/api.const';
import { TMessage } from '@/types/appointments.types';
import { HubConnectionBuilder, HubConnection } from '@microsoft/signalr';
import { se } from 'date-fns/locale';
import { get } from 'http';
import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useEffect,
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
  peerConnection: RTCPeerConnection | null;
  stream: MediaStream | null;
  remoteStream: MediaStream | null;
  callReceived: boolean;
  startConnection: () => void;
  sendMessage: (message: string) => void;
  sendTypingStatus: (isTyping: boolean) => void;
  call: (conversationId: string) => void;
  sendOffer: (offer: RTCSessionDescription) => void;
  sendAnswer: (answer: RTCSessionDescription) => void;
  sendCandidate: (candidate: RTCIceCandidate) => void;
  disconnectCall: () => void;
  setStream: (stream: MediaStream) => void;
  setCallReceived: (callReceived: boolean) => void;
  setCurrentAppointmentId: (appointmentId: string) => void;
};

const initialState: TSocketContext = {
  messages: [],
  isTyping: false,
  peerConnection: null,
  stream: null,
  remoteStream: null,
  callReceived: false,
  startConnection: () => {},
  sendMessage: () => {},
  sendTypingStatus: () => {},
  call: () => {},
  sendOffer: () => {},
  sendAnswer: () => {},
  sendCandidate: () => {},
  disconnectCall: () => {},
  setStream: () => {},
  setCallReceived: () => {},
  setCurrentAppointmentId: () => {},
};

const SocketContext = createContext<TSocketContext>(initialState);
const SocketProvider: FC<Props> = ({ children }) => {
  const [connection, setConnection] = useState<HubConnection | null>(null);
  const [messages, setMessages] = useState<TMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [peerConnection, setPeerConnection] =
    useState<RTCPeerConnection | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [callReceived, setCallReceived] = useState<boolean>(false);
  const [currentAppointmentId, setCurrentAppointmentId] = useState<
    string | null
  >(null);

  useEffect(() => {
    console.log('creating connection');
    const newConnection = new HubConnectionBuilder()
      .withUrl(`${CURRENT_API_URL}/conversation`, {
        headers: {
          Authorization: `Bearer ${getAccessToken()}`,
        },
      })
      .withAutomaticReconnect()
      .build();

    newConnection.on(
      ChatEvents.ReceiveMessageList,
      (messageList: TMessage[]) => {
        setMessages(messageList);
      }
    );
    newConnection.on(ChatEvents.ReceiveMessage, (message: TMessage) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });
    newConnection.on(ChatEvents.ReceiveMessageList, (isTyping: boolean) => {
      setIsTyping(isTyping);
    });
    newConnection.on(ChatEvents.OnCall, () => {
      setCallReceived(true);
      const newPeerConnection = new RTCPeerConnection();
      newPeerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          newConnection.send(ChatServerEvents.SendCandidate, event.candidate);
        }
      };
      newPeerConnection.ontrack = (event) => {
        setRemoteStream(event.streams[0]);
      };
      newPeerConnection.onnegotiationneeded = async () => {
        const offer = await newPeerConnection.createOffer();
        await newPeerConnection.setLocalDescription(offer);
        newConnection.send(ChatServerEvents.SendOffer, offer);
      };
      newPeerConnection.oniceconnectionstatechange = () => {
        if (newPeerConnection.iceConnectionState === 'disconnected') {
          newConnection.send(ChatServerEvents.Disconnect);
        }
      };
      setPeerConnection(newPeerConnection);
    });
    newConnection.on(
      ChatEvents.ReceiveOffer,
      async (offer: RTCSessionDescription) => {
        const newPeerConnection = new RTCPeerConnection();
        newPeerConnection.onicecandidate = (event) => {
          if (event.candidate) {
            newConnection.send(ChatEvents.ReceiveCandidate, event.candidate);
          }
        };
        newPeerConnection.ontrack = (event) => {
          setRemoteStream(event.streams[0]);
        };
        newPeerConnection.oniceconnectionstatechange = () => {
          if (newPeerConnection.iceConnectionState === 'disconnected') {
            newConnection.send(ChatEvents.DisconnectCall);
          }
        };
        newPeerConnection.setRemoteDescription(
          new RTCSessionDescription(offer)
        );
        const answer = await newPeerConnection.createAnswer();
        await newPeerConnection.setLocalDescription(answer);
        newConnection.send(ChatEvents.ReceiveAnswer, answer);
        setPeerConnection(newPeerConnection);
      }
    );
    newConnection.on(
      ChatEvents.ReceiveAnswer,
      (answer: RTCSessionDescription) => {
        peerConnection?.setRemoteDescription(new RTCSessionDescription(answer));
      }
    );
    newConnection.on(
      ChatEvents.ReceiveCandidate,
      (candidate: RTCIceCandidate) => {
        peerConnection?.addIceCandidate(new RTCIceCandidate(candidate));
      }
    );
    newConnection.on(ChatEvents.DisconnectCall, () => {
      peerConnection?.close();
      setPeerConnection(null);
    });

    setConnection(newConnection);
  }, []);

  useEffect(() => {
    peerConnection?.addTrack(
      stream?.getTracks()[0] as MediaStreamTrack,
      stream as MediaStream
    );
  }, [stream, peerConnection]);

  useEffect(() => {
    console.log('starting connection hit');
    if (connection) {
      connection.stop();
    }
    if (currentAppointmentId) {
      console.log('starting connection', currentAppointmentId);
      startConnection();
    }
  }, [currentAppointmentId]);

  const startConnection = async () => {
    try {
      await connection?.start();
      connection?.send(ChatServerEvents.FetchMessages, currentAppointmentId);
    } catch (error) {
      console.log(error);
    }
  };

  const sendMessage = (message: string) => {
    console.log('sending message', currentAppointmentId);
    console.log('connection', connection);
    connection?.send(
      ChatServerEvents.SendMessage,
      message,
      currentAppointmentId
    );
  };

  const sendTypingStatus = (isTyping: boolean) => {
    connection?.send(
      ChatServerEvents.SendTypingStatus,
      isTyping,
      currentAppointmentId
    );
  };

  const sendOffer = (offer: RTCSessionDescription) => {
    connection?.send(ChatServerEvents.SendOffer, offer, currentAppointmentId);
  };

  const sendAnswer = (answer: RTCSessionDescription) => {
    connection?.send(ChatServerEvents.SendAnswer, answer, currentAppointmentId);
  };

  const sendCandidate = (candidate: RTCIceCandidate) => {
    connection?.send(
      ChatServerEvents.SendCandidate,
      candidate,
      currentAppointmentId
    );
  };

  const disconnectCall = () => {
    connection?.send(ChatServerEvents.Disconnect, currentAppointmentId);
  };

  const call = (conversationId: string) => {
    connection?.send(ChatServerEvents.Call, conversationId);
  };

  return (
    <SocketContext.Provider
      value={{
        messages,
        isTyping,
        peerConnection,
        stream,
        remoteStream,
        callReceived,
        startConnection,
        sendMessage,
        sendTypingStatus,
        call,
        sendOffer,
        sendAnswer,
        sendCandidate,
        disconnectCall,
        setStream,
        setCallReceived,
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

export { SocketProvider, useSocket };
