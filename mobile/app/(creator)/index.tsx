import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { entries, scriptTitle, statusLabel } from '../../src/contracts';
import { useLibrary } from '../../src/library';
import { scriptDisplay } from '../../src/script-display';
import { Button, color, ErrorText, Screen, styles, Wordmark } from '../../src/ui';

export default function Home() {
  const router = useRouter();
  const { data, error, loading, refresh } = useLibrary();
  const jobs = useMemo(() => entries(data)
    .sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || '')), [data]);

  return <Screen>
    <View style={styles.bar}>
      <Wordmark />
      <Pressable accessibilityRole="button" accessibilityLabel="Account" onPress={() => router.push('/settings')}
        style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: color.edge, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.5 : 1 })}>
        <View style={{ width: 12, height: 12, borderWidth: 1.5, borderColor: color.ink, borderRadius: 6 }} />
        <View style={{ width: 22, height: 9, borderWidth: 1.5, borderColor: color.ink, borderTopLeftRadius: 12, borderTopRightRadius: 12, marginTop: 3 }} />
      </Pressable>
    </View>
    <View style={{ paddingTop: 18, paddingBottom: 6, gap: 10 }}>
      <Text accessibilityRole="header" style={[styles.h1, { fontSize: 39, lineHeight: 44, letterSpacing: -1.6 }]}>Your next take.</Text>
      <Text style={styles.dim}>A little inspiration. A video only you can make.</Text>
    </View>
    <Pressable accessibilityRole="button" accessibilityLabel="Make a script" testID="create-script" onPress={() => router.push('/create')}
      style={({ pressed }) => ({ backgroundColor: color.ink, borderRadius: 20, padding: 22, gap: 24, opacity: pressed ? 0.85 : 1 })}>
      <View style={styles.bar}>
        <Text style={{ color: '#bcbac7', fontSize: 12 }}>start with a link</Text>
        <Text style={{ color: color.panel, fontSize: 27 }}>↗</Text>
      </View>
      <View style={{ gap: 7 }}>
        <Text style={{ color: color.panel, fontSize: 25, letterSpacing: -0.7, fontWeight: '600' }}>make a script</Text>
        <Text style={{ color: '#c4c2cc', fontSize: 13 }}>Instagram or TikTok. Your own direction.</Text>
      </View>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Creator projects" onPress={() => router.push('/projects')}
      style={({ pressed }) => [styles.card, { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, opacity: pressed ? 0.6 : 1 }]}>
      <View style={{ width: 42, height: 42, backgroundColor: color.softInk, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: color.ink, fontSize: 21 }}>▷</Text>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={{ color: color.ink, fontSize: 16, fontWeight: '600' }}>your projects</Text>
        <Text style={[styles.dim, { fontSize: 12 }]}>Record, rework, finish.</Text>
      </View>
      <Text style={{ color: color.dim, fontSize: 23 }}>›</Text>
    </Pressable>
    <View style={[styles.bar, { paddingTop: 16 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
        <Text style={styles.h2}>your scripts</Text>
        <Text style={styles.pillText}>{jobs.length}</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={loading ? 'Refreshing…' : 'Refresh library'} disabled={loading} onPress={() => void refresh()}
        style={{ minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: color.dim, fontSize: 23 }}>↻</Text>
      </Pressable>
    </View>
    <ErrorText message={error} />
    {data?.mobileUnavailable === true && <Text accessibilityLiveRegion="polite" style={styles.dim}>Your saved library is available. Generation and additional scripts couldn’t refresh; try refreshing again.</Text>}
    {!jobs.length && !error && <View style={[styles.card, { paddingVertical: 32, gap: 8 }]}>
      <Text style={styles.h2}>{data ? 'Your next idea starts here.' : 'Opening your library…'}</Text>
      <Text style={styles.dim}>{data ? 'Your saved scripts will appear here.' : 'Just a moment.'}</Text>
    </View>}
    {jobs.map((job, index) => {
      const display = scriptDisplay(job, scriptTitle(job, data));
      return <Pressable key={job.id} testID={`script-${job.id}`} accessibilityRole="button"
        accessibilityLabel={`${display.title}, ${display.example ? 'Example script' : statusLabel(job)}`}
        onPress={() => router.push({ pathname: '/scripts/[id]', params: { id: job.id } })}
        style={({ pressed }) => [styles.card, { flexDirection: 'row', alignItems: 'center', padding: 18, opacity: pressed ? 0.6 : 1 }]}>
        <Text style={{ color: color.dim, fontSize: 12, fontVariant: ['tabular-nums'] }}>{String(index + 1).padStart(2, '0')}</Text>
        <View style={{ flex: 1, gap: 7 }}>
          <Text style={{ color: color.ink, fontSize: 16, lineHeight: 21, fontWeight: '600' }}>{display.title}</Text>
          <Text style={styles.pillText}>{display.example ? 'Example script' : statusLabel(job)}{job.brandName ? ` · ${job.brandName}` : ''}</Text>
        </View>
        <Text style={{ color: color.dim, fontSize: 22 }}>›</Text>
      </Pressable>;
    })}
    <Button secondary label="Format Library" onPress={() => router.push('/formats')} />
  </Screen>;
}
