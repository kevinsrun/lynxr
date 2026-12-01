import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
export function Preview({ uri, start = 0 }: { uri: string; start?: number }) {
  const player = useVideoPlayer({ uri }, (p) => {
    p.loop = false;
  });
  useEffect(() => {
    player.currentTime = start;
    return () => {
      player.pause();
    };
  }, [player, start]);
  return (
    <VideoView
      accessibilityLabel="Local clip preview"
      player={player}
      style={{ width: '100%', height: 340 }}
      nativeControls
      contentFit="contain"
    />
  );
}
