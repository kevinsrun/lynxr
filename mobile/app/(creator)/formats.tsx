import { useMemo, useRef, useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { randomUUID } from 'expo-crypto';
import {
  formats,
  ranking,
  demoScript,
  type FormatDefinition,
} from '../../formats/contract';
import { useLibrary } from '../../src/library';
import type { Brand, Snapshot } from '../../src/jobs';
import { useSession } from '../../src/auth';
import { newProject } from '../../src/studio/model';
import { studioService } from '../../src/studio/service';
import { Back, Button, ErrorText, Screen, styles } from '../../src/ui';
export default function FormatLibrary() {
  const owner = useSession()!.user.id;
  const router = useRouter();
  const { data } = useLibrary();
  const api = useMemo(() => studioService(owner), [owner]);
  const [chosen, setChosen] = useState<FormatDefinition | null>(null);
  const [brandId, setBrand] = useState('');
  const [consent, setConsent] = useState(false);
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const brands = [
    ...(Array.isArray(data?.brands) ? (data.brands as Brand[]) : []),
    ...((data?.mobile as Snapshot | undefined)?.brands ?? []),
  ];
  const brand = brands.find((b) => b.id === brandId);
  const local = __DEV__ && process.env.EXPO_PUBLIC_LOCAL_TEST === '1';
  async function generate() {
    if (lock.current || !chosen || !brand?.description || !consent || !local) return;
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      const job = demoScript(
        {
          version: 1,
          id: randomUUID(),
          ownerId: owner,
          formatId: chosen.id,
          formatVersion: chosen.version,
          brand: { ...brand, description: brand.description },
          consent: true,
          mode: 'synthetic_fixture',
        },
        new Date().toISOString(),
      );
      const project = await api.save(
        newProject(
          owner,
          job,
          job.title!,
          randomUUID,
          new Date().toISOString(),
        ),
        true,
      );
      router.push({
        pathname: '/studio/[project]',
        params: { project: project.id },
      });
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Couldn’t create the local format demo.',
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  if (!local) return <Screen>
    <Back onPress={() => router.replace('/')} />
    <Text style={styles.h1}>Format library</Text>
    <Text style={styles.dim}>No formats are available yet. Your scripts and recording projects are ready in your library.</Text>
  </Screen>;
  return (
    <Screen>
      <Button secondary label="Back to library" onPress={() => router.back()} />
      <Text style={styles.h1}>Format Library</Text>
      <ErrorText message={error} />
      <Text style={styles.dim}>{ranking.reason}</Text>
      {!chosen ? (
        formats.map((f) => (
          <View key={f.id} style={styles.card}>
            <Text style={styles.h2}>{f.name}</Text>
            <Text style={styles.dim}>
              Synthetic design · internal prototype only · no performance
              evidence
            </Text>
            <Button
              label={`Inspect ${f.name}`}
              onPress={() => {
                setChosen(f);
                setConsent(false);
              }}
            />
          </View>
        ))
      ) : (
        <>
          <Button
            secondary
            label="Choose another format"
            disabled={busy}
            onPress={() => setChosen(null)}
          />
          <Text style={styles.h2}>{chosen.name}</Text>
          <Text style={styles.body}>
            Hook: {chosen.hook.mechanism} · {chosen.hook.description}
          </Text>
          {chosen.beats.map((b, i) => (
            <Text key={i} style={styles.body}>
              {i + 1}. {b.role} · {b.seconds}s design target · {b.description}
            </Text>
          ))}
          <Text style={styles.body}>
            Delivery: {chosen.delivery}. Pace: unknown. Product entry:{' '}
            {chosen.productEntry} (design target). Reveal/payoff: unknown.
          </Text>
          <Text style={styles.body}>
            Visual structure: {chosen.visualStructure ?? 'unknown'}
          </Text>
          <Text style={styles.body}>
            CTA: {chosen.cta.description}. Audience/niche: unknown.
          </Text>
          <View style={styles.card}>
            <Text style={styles.kicker}>Evidence and permissions</Text>
            <Text style={styles.body}>{chosen.provenance.reference}</Text>
            <Text style={styles.dim}>
              {chosen.provenance.taxonomy} ·{' '}
              {chosen.provenance.taxonomyReference}
            </Text>
            {chosen.limitations.map((l) => (
              <Text key={l} style={styles.dim}>
                • {l}
              </Text>
            ))}
            <Text style={styles.error}>
              No cleared research videos are included. No commercial-reuse
              approval is claimed.
            </Text>
          </View>
          <Text style={styles.h2}>Intended brand</Text>
          {brands.map((b) => (
            <Button
              secondary
              key={b.id}
              label={`${b.id === brandId ? '✓ ' : ''}${b.name}`}
              disabled={busy}
              onPress={() => setBrand(b.id)}
            />
          ))}
          {!brands.length && (
            <Text style={styles.dim}>
              Create a brand through the existing Make a script flow first. No
              creator document is modified by this format demo.
            </Text>
          )}
          <Text style={styles.dim}>
            This produces an explicitly synthetic editable script fixture, then
            opens it in Creator Studio. It uses no model, allowance or backend
            write. Brand descriptions are not verified evidence; the fixture
            asks you to supply accurate facts.
          </Text>
          <Switch
            accessibilityLabel="Acknowledge synthetic format demo"
            value={consent}
            disabled={busy}
            onValueChange={setConsent}
          />
          <Button
            label={
              busy ? 'Preparing demo…' : 'Create labelled brand-script demo'
            }
            disabled={busy || !local || !consent || !brand?.description}
            onPress={() => void generate()}
          />
          {!local && (
            <Text style={styles.dim}>
              Demo generation is restricted to the labelled local Debug
              environment. Real generation needs approved staging integration.
            </Text>
          )}
        </>
      )}
    </Screen>
  );
}
