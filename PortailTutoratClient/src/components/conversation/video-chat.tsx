import { cn } from '@/lib/utils';
import { useSocket } from '@/providers/socket-provider';
import { FC, useEffect, useRef } from 'react';
import { Button } from '../ui/button';
import { Mic, ScreenShare, VideoOff } from 'lucide-react';

type Props = {
  className?: string;
};

const VideoChat: FC<Props> = ({ className }) => {
  const { stream, remoteStream } = useSocket();

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const videoContainerClassname =
    'border-2 border-message-primary rounded bg-black';
  const videoClassname = 'w-full h-full object-cover';
  const controlsClassname =
    'flex justify-around items-center rounded-full backdrop-blur-md absolute bottom-4 left-4 p-4 w-56 h-20  z-20 border-2 border-gray-50 bg-message-primary/50';
  const btnClassname = 'rounded-lg  hover:scale-105 hover:bg-slate-400';

  useEffect(() => {
    if (stream) {
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    }
  }, [stream]);

  useEffect(() => {
    if (remoteStream) {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = remoteStream;
      }
    }
  }, [remoteStream]);

  return (
    <div className={cn('grow relative min-h-full h-0', className)}>
      <div
        className={cn('overflow-hidden w-full h-full', videoContainerClassname)}
      >
        <video
          className={videoClassname}
          ref={remoteVideoRef}
          autoPlay
          playsInline
        ></video>
      </div>
      <div
        className={cn(
          'overflow-hidden absolute z-10 bottom-4 right-4 h-56 w-96',
          videoContainerClassname
        )}
      >
        <video
          className={videoClassname}
          ref={videoRef}
          autoPlay
          playsInline
          muted
        ></video>
      </div>
      <div className={controlsClassname}>
        <Button className={btnClassname}>
          <VideoOff />
        </Button>
        <Button className={btnClassname}>
          <Mic />
        </Button>
        <Button className={btnClassname}>
          <ScreenShare />
        </Button>
      </div>
    </div>
  );
};

export default VideoChat;
