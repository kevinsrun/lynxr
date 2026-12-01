import type { ReactNode } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { brand } from './branding';

export const color = {
  ink: '#14122b', dim: '#6c6a76', panel: '#fdfdfb', bg: '#f5f5f2',
  edge: '#e4e4df', bad: '#9a3651', softInk: '#eeede9',
};

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingTop: 18, paddingBottom: 40, gap: 20 },
  card: { backgroundColor: color.panel, borderColor: color.edge, borderWidth: StyleSheet.hairlineWidth, borderRadius: 18, padding: 20, gap: 14 },
  bar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  grow: { flex: 1, flexBasis: 190 },
  kicker: { color: color.dim, fontSize: 12, fontWeight: '600', letterSpacing: 0.5, textTransform: 'lowercase' },
  h1: { color: color.ink, fontSize: 34, lineHeight: 39, fontWeight: '700', letterSpacing: -1.3 },
  h2: { color: color.ink, fontSize: 21, lineHeight: 27, fontWeight: '600', letterSpacing: -0.5 },
  body: { color: color.ink, fontSize: 16, lineHeight: 23 },
  dim: { color: color.dim, fontSize: 14, lineHeight: 20 },
  error: { color: color.bad, fontSize: 15, lineHeight: 21 },
  input: {
    minHeight: 54, backgroundColor: color.panel, color: color.ink, borderColor: color.edge,
    borderWidth: 1, borderRadius: 12, fontSize: 16, paddingHorizontal: 16, paddingVertical: 14,
  },
  button: { minHeight: 52, justifyContent: 'center', alignItems: 'center', borderRadius: 14, padding: 14, backgroundColor: color.ink },
  secondary: { backgroundColor: color.softInk },
  buttonText: { color: color.panel, fontSize: 15, fontWeight: '600', textAlign: 'center', textTransform: 'lowercase' },
  centered: { justifyContent: 'center', alignItems: 'center', padding: 22, gap: 12 },
  spread: { gap: 8 },
  wordmark: { color: color.ink, fontSize: 27, fontWeight: '800', letterSpacing: -1.5, textTransform: 'lowercase' },
  pill: { alignSelf: 'flex-start', backgroundColor: color.softInk, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  pillText: { color: color.dim, fontSize: 11, fontWeight: '600' },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: color.edge },
});

export function Screen({ children }: { children: ReactNode }) {
  return <SafeAreaView style={styles.screen} edges={['top', 'bottom', 'left', 'right']}>
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

export function Wordmark() {
  return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
    <Image source={require('../assets/mark.png')} style={{ width: 34, height: 34 }} accessibilityIgnoresInvertColors accessible={false} />
    <Text style={styles.wordmark}>{brand.name}</Text>
  </View>;
}

export function Button({ label, onPress, secondary, disabled, testID, compact }: {
  label: string; onPress: () => void; secondary?: boolean; disabled?: boolean; testID?: string; compact?: boolean;
}) {
  return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled}
    onPress={onPress} style={({ pressed }) => [styles.button, secondary && styles.secondary, compact && { minHeight: 44, padding: 11 },
      (disabled || pressed) && { opacity: disabled ? 0.52 : 0.82 }]}>
    <Text style={[styles.buttonText, secondary && { color: color.ink }, compact && { fontSize: 13 }]}>{label}</Text>
  </Pressable>;
}

export function Back({ onPress, label = 'Back to library', disabled }: { onPress: () => void; label?: string; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
    style={({ pressed }) => ({ minHeight: 44, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 9, opacity: pressed ? 0.5 : 1 })}>
    <Text style={{ color: color.ink, fontSize: 25 }}>‹</Text>
    <Text style={{ color: color.dim, fontSize: 14, textTransform: 'lowercase' }}>{label}</Text>
  </Pressable>;
}

export function Loading({ label }: { label: string }) {
  return <View style={[styles.screen, styles.centered]} accessibilityLiveRegion="polite">
    <ActivityIndicator color={color.ink} />
    <Text style={styles.dim}>{label}</Text>
  </View>;
}

export function ErrorText({ message }: { message: string | null }) {
  return message ? <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>{message}</Text> : null;
}
