import { useSocket } from '@/providers/socket-provider';
import { useEffect, useRef } from 'react';

const VideoChat = () => {
  const { stream, remoteStream, onCall } = useSocket();

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, onCall]);

  useEffect(() => {
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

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
