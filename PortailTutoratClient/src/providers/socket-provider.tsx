import { CURRENT_API_URL } from '@/dao/constants/api.const';
import { TMessage } from '@/types/appointments.types';
import { HubConnectionBuilder, HubConnection } from '@microsoft/signalr';
import { use } from 'i18next';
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
  currentConversationId: string | null;
  callReceived: boolean;
  sendMessage: (message: string) => void;
  sendTypingStatus: (isTyping: boolean) => void;
  call: (conversationId: string) => void;
  sendOffer: (offer: RTCSessionDescription) => void;
  sendAnswer: (answer: RTCSessionDescription) => void;
  sendCandidate: (candidate: RTCIceCandidate) => void;
  disconnectCall: () => void;
  setStream: (stream: MediaStream) => void;
  setCurrentConversationId: (conversationId: string) => void;
  setCallReceived: (callReceived: boolean) => void;
};

const initialState: TSocketContext = {
  messages: [],
  isTyping: false,
  peerConnection: null,
  stream: null,
  remoteStream: null,
  currentConversationId: null,
  callReceived: false,
  sendMessage: () => {},
  sendTypingStatus: () => {},
  call: () => {},
  sendOffer: () => {},
  sendAnswer: () => {},
  sendCandidate: () => {},
  disconnectCall: () => {},
  setStream: () => {},
  setCurrentConversationId: () => {},
  setCallReceived: () => {},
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
  const [currentConversationId, setCurrentConversationId] = useState<
    string | null
  >(null);
  const [callReceived, setCallReceived] = useState<boolean>(false);

  useEffect(() => {
    const newConnection = new HubConnectionBuilder()
      .withUrl(`${CURRENT_API_URL}/chat`)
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
  }, [peerConnection]);

  useEffect(() => {
    peerConnection?.addTrack(
      stream?.getTracks()[0] as MediaStreamTrack,
      stream as MediaStream
    );
  }, [stream, peerConnection]);

  useEffect(() => {
    connection?.start();
    connection?.send(ChatServerEvents.FetchMessages);
  }, [connection]);

  const sendMessage = (message: string) => {
    connection?.send(
      ChatServerEvents.SendMessage,
      message,
      currentConversationId
    );
  };

  const sendTypingStatus = (isTyping: boolean) => {
    connection?.send(
      ChatServerEvents.SendTypingStatus,
      isTyping,
      currentConversationId
    );
  };

  const sendOffer = (offer: RTCSessionDescription) => {
    connection?.send(ChatServerEvents.SendOffer, offer, currentConversationId);
  };

  const sendAnswer = (answer: RTCSessionDescription) => {
    connection?.send(
      ChatServerEvents.SendAnswer,
      answer,
      currentConversationId
    );
  };

  const sendCandidate = (candidate: RTCIceCandidate) => {
    connection?.send(
      ChatServerEvents.SendCandidate,
      candidate,
      currentConversationId
    );
  };

  const disconnectCall = () => {
    connection?.send(ChatServerEvents.Disconnect, currentConversationId);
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
        currentConversationId,
        callReceived,
        sendMessage,
        sendTypingStatus,
        call,
        sendOffer,
        sendAnswer,
        sendCandidate,
        disconnectCall,
        setCurrentConversationId,
        setStream,
        setCallReceived,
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
