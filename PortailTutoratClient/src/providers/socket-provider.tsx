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

const config: RTCConfiguration = {
  iceServers: [
    {
      urls: 'stun:stun1.l.google.com:19302',
    },
  ],
  bundlePolicy: 'max-compat',
};

type Props = PropsWithChildren;

type TSocketContext = {
  messages: TMessage[];
  isTyping: boolean;
  stream: MediaStream | null;
  remoteStream: MediaStream | null;
  callReceived: boolean;
  onCall: boolean;
  startConnection: () => void;
  sendMessage: (message: string) => void;
  sendTypingStatus: (isTyping: boolean) => void;
  call: () => void;
  sendOffer: (offer: RTCSessionDescription) => void;
  sendAnswer: (answer: RTCSessionDescription) => void;
  sendCandidate: (candidate: RTCIceCandidate) => void;
  disconnectCall: () => void;
  setCallReceived: (callReceived: boolean) => void;
  setCurrentAppointmentId: (appointmentId: string) => void;
  getUserMedia: () => void;
};

const initialState: TSocketContext = {
  messages: [],
  isTyping: false,
  stream: null,
  remoteStream: null,
  callReceived: false,
  onCall: false,
  startConnection: () => {},
  sendMessage: () => {},
  sendTypingStatus: () => {},
  call: () => {},
  sendOffer: () => {},
  sendAnswer: () => {},
  sendCandidate: () => {},
  disconnectCall: () => {},
  setCallReceived: () => {},
  setCurrentAppointmentId: () => {},
  getUserMedia: () => {},
};

const SocketContext = createContext<TSocketContext>(initialState);
const SocketProvider: FC<Props> = ({ children }) => {
  const [connection, setConnection] = useState<HubConnection | null>(null);
  const [messages, setMessages] = useState<TMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const streamRef = useRef<MediaStream | null>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const [callReceived, setCallReceived] = useState<boolean>(false);
  const [currentAppointmentId, setCurrentAppointmentId] = useState<
    string | null
  >(null);
  const currentAppointmentIdRef = useRef<string | null>(null);
  const currentPeerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const [onCall, setOnCall] = useState<boolean>(false);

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
      (messageList: TMessage[], appointementId: string) => {
        console.log('Message list comming', appointementId);
        console.log('currentAppointmentId', currentAppointmentIdRef.current);
        if (appointementId !== currentAppointmentIdRef.current) return;
        console.log('Message list here', appointementId);
        setMessages(messageList);
      }
    );
    newConnection.on(
      ChatEvents.ReceiveMessage,
      (message: TMessage, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        setMessages((prevMessages) => [...prevMessages, message]);
      }
    );
    newConnection.on(
      ChatEvents.ReceiveIsTyping,
      (isTyping: boolean, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        setIsTyping(isTyping);
      }
    );
    newConnection.on(ChatEvents.OnCall, async (appointementId: string) => {
      console.log('call received sending offer', appointementId);
      if (appointementId !== currentAppointmentIdRef.current) return;
      setCallReceived(true);
      await getUserMedia();
      const newPeerConnection = new RTCPeerConnection(config);
      newPeerConnection.onicegatheringstatechange = () => {
        console.log(
          'ICE Gathering State:',
          newPeerConnection.iceGatheringState
        );
      };

      newPeerConnection.ontrack = (event) => {
        remoteStreamRef.current = event.streams[0];
      };

      console.log('stream', streamRef);

      streamRef.current?.getTracks().forEach((track) => {
        newPeerConnection.addTrack(track, streamRef.current!);
      });

      newPeerConnection.onicecandidate = (event) => {
        console.log('candidate event hit');
        if (event.candidate) {
          const candidate = {
            type: 'candidate',
            label: event.candidate.candidate,
            id: event.candidate.sdpMid,
          };
          console.log('sending candidate', candidate);
          newConnection.send(
            ChatServerEvents.SendCandidate,
            JSON.stringify(candidate),
            currentAppointmentIdRef.current
          );
        }
      };

      const offer = await newPeerConnection.createOffer();
      await newPeerConnection.setLocalDescription(offer);

      console.log('sending offer', offer);
      newConnection.send(
        ChatServerEvents.SendOffer,
        JSON.stringify(offer),
        currentAppointmentIdRef.current
      );

      newPeerConnection.oniceconnectionstatechange = () => {
        if (newPeerConnection.iceConnectionState === 'disconnected') {
          newConnection.send(
            ChatServerEvents.Disconnect,
            currentAppointmentIdRef.current
          );
        }
      };
      currentPeerConnectionRef.current = newPeerConnection;
      setOnCall(true);
    });
    newConnection.on(
      ChatEvents.ReceiveOffer,
      async (response: string, appointementId: string) => {
        console.log(
          'receiving offer',
          appointementId,
          currentAppointmentIdRef.current,
          response
        );
        if (appointementId !== currentAppointmentIdRef.current) return;
        const newPeerConnection = new RTCPeerConnection(config);
        newPeerConnection.onicegatheringstatechange = () => {
          console.log(
            'ICE Gathering State:',
            newPeerConnection.iceGatheringState
          );
        };

        newPeerConnection.onicecandidate = (event) => {
          console.log('candidate event hit');
          if (event.candidate) {
            const candidate = {
              type: 'candidate',
              label: event.candidate.candidate,
              id: event.candidate.sdpMid,
            };
            console.log('sending candidate', candidate);
            newConnection.send(
              ChatServerEvents.SendCandidate,
              JSON.stringify(candidate),
              currentAppointmentIdRef.current
            );
          }
        };

        newPeerConnection.ontrack = (event) => {
          remoteStreamRef.current = event.streams[0];
        };

        console.log('stream', streamRef.current);

        streamRef.current?.getTracks().forEach((track) => {
          newPeerConnection.addTrack(track, streamRef.current!);
        });

        newPeerConnection.oniceconnectionstatechange = () => {
          if (newPeerConnection.iceConnectionState === 'disconnected') {
            newConnection.send(
              ChatServerEvents.Disconnect,
              currentAppointmentIdRef.current
            );
          }
        };
        const offer = new RTCSessionDescription(JSON.parse(response));
        newPeerConnection.setRemoteDescription(
          new RTCSessionDescription(offer)
        );
        const answer = await newPeerConnection.createAnswer();
        await newPeerConnection.setLocalDescription(answer);

        newConnection.send(
          ChatServerEvents.SendAnswer,
          JSON.stringify(answer),
          currentAppointmentIdRef.current
        );
        console.log('sending answer', answer);
        console.log('setting peer connection', newPeerConnection);
        newPeerConnection.addIceCandidate(undefined);
        currentPeerConnectionRef.current = newPeerConnection;
        setOnCall(true);
      }
    );
    newConnection.on(
      ChatEvents.ReceiveAnswer,
      (response: string, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        console.log('receiving answer', response);
        const answer = new RTCSessionDescription(JSON.parse(response));
        currentPeerConnectionRef.current?.setRemoteDescription(
          new RTCSessionDescription(answer)
        );
        console.log(
          'setting peer connection with answer',
          currentPeerConnectionRef.current
        );
      }
    );
    newConnection.on(
      ChatEvents.ReceiveCandidate,
      (response: string, appointementId: string) => {
        console.log('receiving candidate', response);
        if (appointementId !== currentAppointmentIdRef.current) return;
        const candidate = JSON.parse(response);
        currentPeerConnectionRef.current?.addIceCandidate(
          new RTCIceCandidate({
            candidate: candidate.label,
            sdpMid: candidate.id,
          })
        );
        console.log(
          'setting peer connection with candidate',
          currentPeerConnectionRef.current
        );
      }
    );
    newConnection.on(ChatEvents.DisconnectCall, (appointementId: string) => {
      if (appointementId !== currentAppointmentIdRef.current) return;
      currentPeerConnectionRef.current?.close();
      currentPeerConnectionRef.current = null;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    });

    setConnection(newConnection);

    return () => {
      newConnection.stop();
      currentPeerConnectionRef.current?.close();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      currentPeerConnectionRef.current = null;
    };
  }, []);

  useEffect(() => {
    currentAppointmentIdRef.current = currentAppointmentId;
    handleConnectionChange();

    return () => {
      if (connection) {
        connection
          .stop()
          .catch((error) =>
            console.error('Error during cleanup connection stop:', error)
          );
      }
    };
  }, [currentAppointmentId]);

  const handleConnectionChange = async () => {
    if (connection) {
      try {
        console.log(
          'Stopping existing connection for appointment:',
          currentAppointmentId
        );
        await connection.stop();
      } catch (error) {
        console.error('Error stopping connection:', error);
      }
    }

    setMessages([]);
    setIsTyping(false);
    setCallReceived(false);

    currentPeerConnectionRef.current?.close();
    currentPeerConnectionRef.current = null;

    if (currentAppointmentId) {
      console.log(
        'Starting new connection for appointment:',
        currentAppointmentId
      );
      try {
        await startConnection();
      } catch (error) {
        console.error('Error starting new connection:', error);
      }
    } else {
      console.log('No appointment selected, not starting a connection.');
    }
  };

  const startConnection = async () => {
    try {
      await connection?.start();
      connection?.send(
        ChatServerEvents.FetchMessages,
        currentAppointmentIdRef.current
      );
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
      currentAppointmentIdRef.current
    );
  };

  const sendTypingStatus = (isTyping: boolean) => {
    connection?.send(
      ChatServerEvents.SendTypingStatus,
      isTyping,
      currentAppointmentIdRef.current
    );
  };

  const sendOffer = (offer: RTCSessionDescription) => {
    connection?.send(
      ChatServerEvents.SendOffer,
      offer,
      currentAppointmentIdRef.current
    );
  };

  const sendAnswer = (answer: RTCSessionDescription) => {
    connection?.send(
      ChatServerEvents.SendAnswer,
      answer,
      currentAppointmentIdRef.current
    );
  };

  const sendCandidate = (candidate: RTCIceCandidate) => {
    connection?.send(
      ChatServerEvents.SendCandidate,
      candidate,
      currentAppointmentIdRef.current
    );
  };

  const disconnectCall = () => {
    connection?.send(
      ChatServerEvents.Disconnect,
      currentAppointmentIdRef.current
    );
  };

  const call = () => {
    connection?.send(ChatServerEvents.Call, currentAppointmentIdRef.current);
  };

  const getUserMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;
    } catch (error) {
      console.error('Error accessing media devices.', error);
    }
  };

  return (
    <SocketContext.Provider
      value={{
        messages,
        isTyping,
        callReceived,
        stream: streamRef.current,
        remoteStream: remoteStreamRef.current,
        onCall,
        startConnection,
        sendMessage,
        sendTypingStatus,
        call,
        sendOffer,
        sendAnswer,
        sendCandidate,
        disconnectCall,
        setCallReceived,
        setCurrentAppointmentId,
        getUserMedia,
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
