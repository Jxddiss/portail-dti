import {
  ChatEvents,
  ChatServerEvents,
  useSignalR,
} from '@/providers/socket-provider';
import { FC, useEffect, useRef, useState } from 'react';

const config: RTCConfiguration = {
  iceServers: [
    {
      urls: 'stun:stun1.l.google.com:19302',
    },
  ],
  bundlePolicy: 'max-compat',
};

type Props = {
  currentAppointmentId: string;
  onCall: boolean;
};

const VideoChat: FC<Props> = ({ currentAppointmentId, onCall }) => {
  const hubConnection = useSignalR();

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [peerConnection, setPeerConnection] =
    useState<RTCPeerConnection | null>(null);

  const startCall = async () => {
    hubConnection?.send(ChatServerEvents.Call, currentAppointmentId);
  };

  const handleIncommingCall = async (appointementId: string) => {
    if (appointementId !== currentAppointmentId) return;

    const localStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    });
    videoRef.current!.srcObject = localStream;
    const newPeerConnection = new RTCPeerConnection(config);
    newPeerConnection.onicegatheringstatechange = () => {
      console.log('ICE Gathering State:', newPeerConnection.iceGatheringState);
    };

    newPeerConnection.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    localStream.getTracks().forEach((track) => {
      newPeerConnection.addTrack(track, localStream);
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
        hubConnection?.send(
          ChatServerEvents.SendCandidate,
          JSON.stringify(candidate),
          currentAppointmentId
        );
      }
    };

    const offer = await newPeerConnection.createOffer();
    await newPeerConnection.setLocalDescription(offer);

    console.log('sending offer', offer);
    hubConnection?.send(
      ChatServerEvents.SendOffer,
      JSON.stringify(offer),
      currentAppointmentId
    );

    newPeerConnection.oniceconnectionstatechange = () => {
      if (newPeerConnection.iceConnectionState === 'disconnected') {
        hubConnection?.send(ChatServerEvents.Disconnect, currentAppointmentId);
      }
    };
    setPeerConnection(newPeerConnection);
  };

  const handleIncommingOffer = async (description: string) => {
    const newPeerConnection = new RTCPeerConnection(config);
    newPeerConnection.onicegatheringstatechange = () => {
      console.log('ICE Gathering State:', newPeerConnection.iceGatheringState);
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
        hubConnection?.send(
          ChatServerEvents.SendCandidate,
          JSON.stringify(candidate),
          currentAppointmentId
        );
      }
    };

    newPeerConnection.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    const localStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    });

    localStream.getTracks().forEach((track) => {
      newPeerConnection.addTrack(track, localStream);
    });

    newPeerConnection.oniceconnectionstatechange = () => {
      if (newPeerConnection.iceConnectionState === 'disconnected') {
        hubConnection?.send(ChatServerEvents.Disconnect, currentAppointmentId);
      }
    };
    const offer = new RTCSessionDescription(JSON.parse(description));
    newPeerConnection.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await newPeerConnection.createAnswer();
    await newPeerConnection.setLocalDescription(answer);

    hubConnection?.send(
      ChatServerEvents.SendAnswer,
      JSON.stringify(answer),
      currentAppointmentId
    );
    console.log('sending answer', answer);
    console.log('setting peer connection', newPeerConnection);
    newPeerConnection.addIceCandidate(undefined);
    setPeerConnection(newPeerConnection);
  };

  const handleIncommingAnswer = (description: string) => {
    const answer = new RTCSessionDescription(JSON.parse(description));
    peerConnection?.setRemoteDescription(new RTCSessionDescription(answer));
    console.log('setting peer connection with answer', peerConnection);
  };

  const handleIncommingCandidate = (response: string) => {
    const candidate = JSON.parse(response);
    peerConnection?.addIceCandidate(
      new RTCIceCandidate({
        candidate: candidate.label,
        sdpMid: candidate.id,
      })
    );
    console.log('setting peer connection with candidate', peerConnection);
  };

  const handleDisconnect = () => {
    const localStream = videoRef.current?.srcObject as MediaStream;
    localStream.getTracks().forEach((track) => {
      track.stop();
    });
    peerConnection?.close();
    setPeerConnection(null);
  };

  useEffect(() => {
    hubConnection?.on(ChatEvents.OnCall, async (appointementId: string) => {
      handleIncommingCall(appointementId);
    });

    hubConnection?.on(
      ChatEvents.ReceiveOffer,
      async (response: string, appointementId: string) => {
        if (appointementId !== currentAppointmentId) return;
        handleIncommingOffer(response);
      }
    );

    hubConnection?.on(
      ChatEvents.ReceiveAnswer,
      (response: string, appointementId: string) => {
        if (appointementId !== currentAppointmentId) return;
        console.log('receiving answer', response);
        handleIncommingAnswer(response);
      }
    );

    hubConnection?.on(
      ChatEvents.ReceiveCandidate,
      (response: string, appointementId: string) => {
        if (appointementId !== currentAppointmentId) return;
        console.log('receiving candidate', response);
        handleIncommingCandidate(response);
      }
    );

    hubConnection?.on(ChatEvents.DisconnectCall, (appointementId: string) => {
      if (appointementId !== currentAppointmentId) return;
      handleDisconnect();
    });
  }, [hubConnection]);

  useEffect(() => {
    if (onCall) {
      startCall();
    }
  }, [onCall]);

  return (
    <div>
      <div className="">
        <video ref={videoRef} autoPlay playsInline muted></video>
      </div>
      <div>
        <video ref={remoteVideoRef} autoPlay playsInline></video>
      </div>
    </div>
  );
};

export default VideoChat;
