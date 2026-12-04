import { Text } from '../ui';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { AppState, Linking, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StudioCamera } from '../../modules/lynxr-studio';
import { Button, color } from '../ui';
import type { Shot } from './model';
export function Recorder({
  owner,
  project,
  shot,
  close,
  saved,
  previous,
  next,
}: {
  owner: string;
  project: string;
  shot: Shot;
  close: () => void;
  saved: () => void;
  previous?: () => void;
  next?: () => void;
}) {
  const [facing, setFacing] = useState('front');
  const [recording, setRecording] = useState(false);
  const [state, setState] = useState('loading');
  const [font, setFont] = useState(27);
  const [speed, setSpeed] = useState(24);
  const [playing, setPlaying] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [useCountdown, setUseCountdown] = useState(true);
  const [message, setMessage] = useState('');
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const offset = useRef(0);
  const max = useRef(0);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      offset.current = Math.min(max.current, offset.current + speed / 20);
      scroll.current?.scrollTo({ y: offset.current, animated: false });
    }, 50);
    return () => clearInterval(timer);
  }, [playing, speed]);
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      setRecording(true);
      setPlaying(true);
      return;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s !== 'active') {
        setCountdown(null);
        setPlaying(false);
        setRecording(false);
      }
    });
    return () => sub.remove();
  }, []);
  useEffect(() => {
    offset.current = 0;
    scroll.current?.scrollTo({ y: 0, animated: false });
    setPlaying(false);
  }, [shot.id]);
  const busy =
    recording ||
    state === 'recording' ||
    state === 'finishing' ||
    countdown !== null;
  return (
    <View style={{ flex: 1, backgroundColor: color.bg }}>
      <StudioCamera
        style={StyleSheet.absoluteFill}
        ownerId={owner}
        projectId={project}
        shotId={shot.id}
        facing={facing}
        recording={recording}
        onState={(e) => {
          const { state, message } = e.nativeEvent;
          setState(state);
          if (message) setMessage(message);
          if (state === 'saved') {
            setRecording(false);
            setPlaying(false);
            saved();
          }
          if (state === 'error') {
            setRecording(false);
            setPlaying(false);
          }
        }}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16, gap: 8, flexGrow: 1 }}
      >
        <View style={{ backgroundColor: color.glass, padding: 12, borderRadius: 18, gap: 6 }}>
        <Text style={{ color: color.ink, fontSize: 20, fontWeight: '700' }}>
          {shot.label} · {state}
        </Text>
        <Text style={{ color: color.ink }}>
          {message ||
            'Front preview mirrors; recorded video does not. Hold the phone upright.'}
        </Text>
        </View>
        <View
          style={{
            backgroundColor: color.glass,
            borderRadius: 16,
            padding: 14,
            height: Math.min(320, Math.max(160, height * 0.32)),
          }}
        >
          <Text style={{ color: color.dim, marginBottom: 8 }}>
            SPOKEN WORDS · drag to scroll
          </Text>
          <ScrollView
            ref={scroll}
            onContentSizeChange={(_, h) => {
              max.current = Math.max(0, h - 180);
            }}
            onScroll={(e) => {
              offset.current = e.nativeEvent.contentOffset.y;
            }}
            scrollEventThrottle={50}
            onScrollBeginDrag={() => setPlaying(false)}
          >
            <Text
              style={{
                color: color.ink,
                fontSize: font,
                lineHeight: font * 1.4,
              }}
            >
              {shot.spoken === null
                ? 'Spoken words unknown — add them in the shot editor.'
                : shot.spoken || 'Silent beat — no spoken words supplied.'}
            </Text>
          </ScrollView>
        </View>
        <View style={{ backgroundColor: color.glass, padding: 12, borderRadius: 18, gap: 6 }}>
        <Text style={{ color: color.ink }}>
          FILMING: {shot.visual || 'No filming direction supplied.'}
        </Text>
        {!!shot.onScreen && (
          <Text style={{ color: color.ink }}>ON SCREEN: {shot.onScreen}</Text>
        )}
        </View>
        {countdown !== null && (
          <Text
            accessibilityLiveRegion="polite"
            style={{ fontSize: 54, color: color.ink }}
          >
            {countdown}
          </Text>
        )}
        <View style={{ flex: 1 }} />
        <View style={{ backgroundColor: color.glass, padding: 12, borderRadius: 18, gap: 8 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button
            compact
            secondary
            label={playing ? 'Pause prompter' : 'Play prompter'}
            onPress={() => setPlaying(!playing)}
          />
          <Button
            compact
            secondary
            label={`Speed ${speed}`}
            onPress={() => setSpeed(speed >= 60 ? 12 : speed + 12)}
          />
          <Button
            compact
            secondary
            label={`Text ${font}`}
            onPress={() => setFont(font >= 39 ? 21 : font + 6)}
          />
          <Button
            compact
            secondary
            label={useCountdown ? 'Countdown on' : 'Countdown off'}
            disabled={busy}
            onPress={() => setUseCountdown(!useCountdown)}
          />
        </View>
        <Button
          label={
            recording
              ? 'Stop recording'
              : countdown !== null
                ? 'Cancel countdown'
                : 'Record take'
          }
          disabled={
            state === 'finishing' ||
            (state !== 'ready' && state !== 'saved' && !busy)
          }
          onPress={() => {
            if (recording) {
              setRecording(false);
              setPlaying(false);
              setState('finishing');
            } else if (countdown !== null) setCountdown(null);
            else if (useCountdown) setCountdown(3);
            else {
              setRecording(true);
              setPlaying(true);
            }
          }}
        />
        {!busy && (
          <Button
            compact
            secondary
            label={facing === 'front' ? 'Use rear camera' : 'Use front camera'}
            onPress={() => setFacing(facing === 'front' ? 'back' : 'front')}
          />
        )}
        {!busy && (
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button
              compact
              secondary
              label="Previous beat"
              disabled={!previous}
              onPress={() => previous?.()}
            />
            <Button
              compact
              secondary
              label="Next beat"
              disabled={!next}
              onPress={() => next?.()}
            />
          </View>
        )}
        {!busy && <Button compact secondary label="Back to shots" onPress={close} />}
        {state === 'error' && (
          <Button
            compact
            secondary
            label="Open permission settings"
            onPress={() => void Linking.openSettings()}
          />
        )}
        </View>
      </ScrollView>
    </View>
  );
}
