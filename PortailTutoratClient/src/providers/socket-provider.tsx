import { getAccessToken } from '@/components/auth/auth.config';
import { CURRENT_API_URL } from '@/dao/constants/api.const';
import { useToast } from '@/hooks/use-toast';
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
import { useTranslation } from 'react-i18next';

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

const videoConfig = { video: true, audio: true };
const screenConfig: DisplayMediaStreamOptions = {
  video: true,
  audio: true,
};

type Props = PropsWithChildren;

type TSocketContext = {
  messages: TMessage[];
  isTyping: boolean;
  stream?: MediaStream;
  remoteStream?: MediaStream;
  callReceived: boolean;
  isCalling: boolean;
  callEnded: boolean;
  setCallEnded: (callEnded: boolean) => void;
  setIsCalling: (isCalling: boolean) => void;
  startConnection: () => void;
  sendMessage: (message: string) => void;
  sendTypingStatus: (isTyping: boolean) => void;
  offerCall: () => void;
  hangUp: () => void;
  setCallReceived: (callReceived: boolean) => void;
  setCurrentAppointmentId: (appointmentId: string) => void;
  getUserMedia: () => void;
  call: () => void;
  toggleMic: () => void;
  toggleVideo: () => void;
  toggleDisplay: () => void;
};

const initialState: TSocketContext = {
  messages: [],
  isTyping: false,
  callReceived: false,
  isCalling: false,
  callEnded: false,
  setCallEnded: () => {},
  setIsCalling: () => {},
  startConnection: () => {},
  sendMessage: () => {},
  sendTypingStatus: () => {},
  offerCall: () => {},
  hangUp: () => {},
  setCallReceived: () => {},
  setCurrentAppointmentId: () => {},
  getUserMedia: () => {},
  call: () => {},
  toggleMic: () => {},
  toggleVideo: () => {},
  toggleDisplay: () => {},
};

const SocketContext = createContext<TSocketContext>(initialState);
const SocketProvider: FC<Props> = ({ children }) => {
  const [connection, setConnection] = useState<HubConnection | null>(null);
  const [messages, setMessages] = useState<TMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isCalling, setIsCalling] = useState<boolean>(false);
  const [stream, setStream] = useState<MediaStream | undefined>();
  const [remoteStream, setRemoteStream] = useState<MediaStream | undefined>();
  const [callReceived, setCallReceived] = useState<boolean>(false);
  const [currentAppointmentId, setCurrentAppointmentId] = useState<
    string | null
  >(null);
  const currentAppointmentIdRef = useRef<string | null>(null);
  const [peerConnection, setPeerConnection] =
    useState<RTCPeerConnection | null>(null);
  const [callEnded, setCallEnded] = useState<boolean>(false);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const camOpenRef = useRef<boolean>(false);
  const { toast } = useToast();
  const { t } = useTranslation();

  useEffect(() => {
    console.log('creating connection');
    const newConnection = new HubConnectionBuilder()
      .withUrl(`${CURRENT_API_URL}/conversation`, {
        accessTokenFactory: () => getAccessToken(),
      })
      .configureLogging('Information')
      .withAutomaticReconnect()
      .build();

    setConnection(newConnection);

    return () => {
      newConnection.stop();
      peerConnection?.close();
      stream?.getTracks().forEach((track) => track.stop());
      setStream(undefined);
      setPeerConnection(null);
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
  }, [currentAppointmentId, connection]);

  useEffect(() => {
    connection?.on(
      ChatEvents.ReceiveMessageList,
      (messageList: TMessage[], appointementId: string) => {
        console.log('Message list comming', appointementId);
        console.log('currentAppointmentId', currentAppointmentIdRef.current);
        if (appointementId !== currentAppointmentIdRef.current) return;
        console.log('Message list here', appointementId);
        setMessages(messageList);
      }
    );
    connection?.on(
      ChatEvents.ReceiveMessage,
      (message: TMessage, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        setMessages((prevMessages) => [...prevMessages, message]);
      }
    );
    connection?.on(
      ChatEvents.ReceiveIsTyping,
      (isTyping: boolean, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        setIsTyping(isTyping);
      }
    );
    connection?.on(ChatEvents.OnCall, (appointementId: string) => {
      if (appointementId !== currentAppointmentIdRef.current) return;
      setCallReceived(true);
    });
    connection?.on(
      ChatEvents.ReceiveOffer,
      (response: string, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        handleConfirmCall(new RTCSessionDescription(JSON.parse(response)));
      }
    );
    connection?.on(
      ChatEvents.ReceiveAnswer,
      (response: string, appointementId: string) => {
        if (appointementId !== currentAppointmentIdRef.current) return;
        console.log('receiving answer', response);
        const answer = new RTCSessionDescription(JSON.parse(response));
        peerConnectionRef.current?.setRemoteDescription(
          new RTCSessionDescription(answer)
        );
        console.log(
          'setting peer connection with answer',
          peerConnectionRef.current
        );
      }
    );
    connection?.on(
      ChatEvents.ReceiveCandidate,
      (response: string, appointementId: string) => {
        console.log('receiving candidate', response);
        if (appointementId !== currentAppointmentIdRef.current) return;
        const candidate = JSON.parse(response);
        peerConnectionRef.current?.addIceCandidate(
          new RTCIceCandidate({
            candidate: candidate.label,
            sdpMid: candidate.id,
          })
        );
        console.log(
          'setting peer connection with candidate',
          peerConnectionRef.current
        );
      }
    );
    connection?.on(ChatEvents.DisconnectCall, (appointementId: string) => {
      if (appointementId !== currentAppointmentIdRef.current) return;
      endCallToaster();
      disconnectCall();
      setCallEnded(true);
    });
  }, [connection]);

  const sendOffer = async (peerConnection: RTCPeerConnection) => {
    const offer = await peerConnection.createOffer();
    await peerConnection.setLocalDescription(offer);
    console.log('sending offer', offer);
    connection?.send(
      ChatServerEvents.SendOffer,
      JSON.stringify(offer),
      currentAppointmentIdRef.current
    );
    console.log('sending offer', offer);
  };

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
    setIsCalling(false);
    setCallEnded(false);
    setStream(undefined);
    setRemoteStream(undefined);

    disconnectCall();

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

  const offerCall = async () => {
    setCallEnded(false);
    const newPeerConnection = new RTCPeerConnection(config);
    const newStream = await getUserMedia();
    newStream?.getTracks().forEach((track) => {
      newPeerConnection.addTrack(track, newStream);
    });
    setupPeerConnection(newPeerConnection);
    await sendOffer(newPeerConnection);
    setPeerConnection(newPeerConnection);
    peerConnectionRef.current = newPeerConnection;
    setStream(newStream);
  };

  const handleConfirmCall = async (offer: RTCSessionDescription) => {
    await peerConnectionRef.current?.setRemoteDescription(offer);
    const answer = await peerConnectionRef.current?.createAnswer();
    await peerConnectionRef.current?.setLocalDescription(answer);
    console.log('sending answer', answer);
    connection?.send(
      ChatServerEvents.SendAnswer,
      JSON.stringify(answer),
      currentAppointmentIdRef.current
    );
  };

  const setupPeerConnection = async (peerConnection: RTCPeerConnection) => {
    peerConnection.onicegatheringstatechange = () => {
      console.log('ICE Gathering State:', peerConnection.iceGatheringState);
    };

    peerConnection.onicecandidate = (event) => {
      console.log('candidate event hit');
      if (event.candidate) {
        const candidate = {
          type: 'candidate',
          label: event.candidate.candidate,
          id: event.candidate.sdpMid,
        };
        console.log('sending candidate', candidate);
        connection?.send(
          ChatServerEvents.SendCandidate,
          JSON.stringify(candidate),
          currentAppointmentIdRef.current
        );
      }
    };

    peerConnection.ontrack = (event) => {
      setRemoteStream(event.streams[0]);
    };

    console.log('stream', stream);

    peerConnection.oniceconnectionstatechange = () => {
      if (peerConnection.iceConnectionState === 'disconnected') {
        connection?.send(
          ChatServerEvents.Disconnect,
          currentAppointmentIdRef.current
        );
      }
    };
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

  const call = async () => {
    setCallEnded(false);
    const newPeerConnection = new RTCPeerConnection(config);
    const newStream = await getUserMedia();
    newStream?.getTracks().forEach((track) => {
      newPeerConnection.addTrack(track, newStream);
    });
    peerConnectionRef.current = newPeerConnection;
    setupPeerConnection(newPeerConnection);
    connection?.send(ChatServerEvents.Call, currentAppointmentIdRef.current);
    setPeerConnection(newPeerConnection);
    setStream(newStream);
    setIsCalling(true);
  };

  const hangUp = () => {
    endCallToaster();
    disconnectCall();
    setCallEnded(true);
    connection?.send(
      ChatServerEvents.Disconnect,
      currentAppointmentIdRef.current
    );
  };

  const disconnectCall = () => {
    peerConnectionRef.current?.getSenders().forEach((sender) => {
      sender.track?.stop();
    });
    peerConnectionRef.current?.close();
    peerConnectionRef.current = null;
    stream?.getTracks().forEach((track) => {
      track.stop();
    });
    remoteStream?.getTracks().forEach((track) => {
      track.stop();
    });
    setPeerConnection(null);
    setStream(undefined);
    setRemoteStream(undefined);
  };

  const endCallToaster = () => {
    let title = t('conversation.callEnded');
    let message = t('conversation.callEndedDescription');
    if (!peerConnectionRef.current?.currentRemoteDescription) {
      message = t('conversation.callRefused');
      title = t('conversation.callRefusedDescription');
    }
    toast({
      title: title,
      description: message,
    });
    return;
  };

  const getUserMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia(videoConfig);
      camOpenRef.current = true;
      return stream;
    } catch (error) {
      console.error('Error accessing media devices.', error);
    }
  };

  const toggleMic = () => {
    stream?.getAudioTracks().forEach((track) => {
      track.enabled = !track.enabled;
    });
    setStream(stream);
  };

  const toggleVideo = () => {
    stream?.getVideoTracks().forEach((track) => {
      track.enabled = !track.enabled;
    });
    setStream(stream);
  };

  const toggleDisplay = async () => {
    stream?.getVideoTracks()[0].stop();
    if (camOpenRef.current) {
      const stream = await navigator.mediaDevices.getDisplayMedia(screenConfig);
      peerConnectionRef.current?.getSenders().forEach((sender) => {
        if (sender.track?.kind === 'video') {
          sender.replaceTrack(stream.getVideoTracks()[0]);
        }
      });
      setStream(stream);
      camOpenRef.current = false;
    } else {
      const stream = await navigator.mediaDevices.getUserMedia(videoConfig);
      peerConnectionRef.current?.getSenders().forEach((sender) => {
        if (sender.track?.kind === 'video') {
          sender.replaceTrack(stream.getVideoTracks()[0]);
        }
      });
      setStream(stream);
      camOpenRef.current = true;
    }
  };

  return (
    <SocketContext.Provider
      value={{
        messages,
        isTyping,
        callReceived,
        isCalling,
        callEnded,
        stream,
        remoteStream,
        setCallEnded,
        setIsCalling,
        startConnection,
        sendMessage,
        sendTypingStatus,
        offerCall,
        hangUp,
        setCallReceived,
        setCurrentAppointmentId,
        getUserMedia,
        call,
        toggleMic,
        toggleVideo,
        toggleDisplay,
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
