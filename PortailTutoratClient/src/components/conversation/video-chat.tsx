import { cn } from '@/lib/utils';
import { useSocket } from '@/providers/socket-provider';
import { FC, useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import {
  CameraOff,
  Mic,
  MicOff,
  PhoneOffIcon,
  ScreenShare,
  ScreenShareOff,
  Video,
  VideoOff,
} from 'lucide-react';

type Props = {
  className?: string;
};

const VideoChat: FC<Props> = ({ className }) => {
  const {
    stream,
    remoteStream,
    toggleMic,
    toggleVideo,
    toggleDisplay,
    hangUp,
  } = useSocket();
  const [isSharingScreen, setIsSharingScreen] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isMicEnabled, setIsMicEnabled] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const videoContainerClassname =
    'border-2 border-muted rounded-lg bg-background aspect-video';
  const videoClassname = 'w-full h-full object-cover aspect-video';
  const controlsClassname =
    'opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 items-center rounded-lg backdrop-blur-md absolute bottom-4 [&_svg]:size-5 left-4 p-2 bg-chart-1/40';
  const btnClassname = 'hover:scale-105 hover:bg-chart-1';

  useEffect(() => {
    if (stream) {
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        stream.getVideoTracks;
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

  const handleMicToggle = () => {
    setIsMicEnabled((prev) => !prev);
    toggleMic();
  };

  const handleVideoToggle = () => {
    setIsVideoEnabled((prev) => !prev);
    toggleVideo();
  };

  const handleDisplayToggle = async () => {
    await toggleDisplay();
    setIsSharingScreen((prev) => !prev);
  };

  return (
    <div className="h-full md:p-2 rounded-lg flex items-center justify-center md:border group w-full">
      <div className={cn('grow animate-growWidth', className)}>
        <div
          className={cn(
            'overflow-hidden w-full',
            videoContainerClassname,
            'aspect-video relative'
          )}
        >
          <video
            className={videoClassname}
            ref={remoteVideoRef}
            autoPlay
            playsInline
          />
          <div
            className={cn(
              'overflow-hidden absolute z-10 bottom-[2%] right-[1%] aspect-video',
              videoContainerClassname,
              ' w-[28%]'
            )}
          >
            <video
              className={videoClassname}
              ref={videoRef}
              autoPlay
              playsInline
              muted
            />
            {!isVideoEnabled && (
              <div className="absolute inset-0">
                <span className="h-full flex items-center justify-center">
                  <CameraOff size={'30%'} className="text-gray-700" />
                </span>
              </div>
            )}
            {!isMicEnabled && (
              <div className="absolute bottom-[5%] right-[4%] bg-muted/40 text-primary backdrop-blur-md w-[12%] aspect-square rounded-full flex items-center justify-center">
                <MicOff size={'50%'} />
              </div>
            )}
          </div>
        </div>
        <div className={controlsClassname}>
          <Button
            className={btnClassname}
            onClick={handleVideoToggle}
            variant={'ghost'}
          >
            {isVideoEnabled && <Video />}
            {!isVideoEnabled && <VideoOff />}
          </Button>
          <Button
            className={btnClassname}
            onClick={handleMicToggle}
            variant={'ghost'}
          >
            {isMicEnabled && <Mic />}
            {!isMicEnabled && <MicOff />}
          </Button>
          <Button
            className={btnClassname}
            onClick={handleDisplayToggle}
            variant={'ghost'}
          >
            {isSharingScreen && <ScreenShareOff />}
            {!isSharingScreen && <ScreenShare />}
          </Button>
          <Button className={btnClassname} onClick={hangUp} variant={'ghost'}>
            <PhoneOffIcon />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoChat;
