import { useCallback, useMemo, useState } from 'react';
import { Text } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSession } from '../../src/auth';
import { studioService } from '../../src/studio/service';
import type { Project } from '../../src/studio/model';
import { Button, ErrorText, Screen, styles } from '../../src/ui';
export default function Projects() {
  const owner = useSession()!.user.id;
  const api = useMemo(() => studioService(owner), [owner]);
  const router = useRouter();
  const [projects, setProjects] = useState<(Project & { damaged?: boolean })[]>(
    [],
  );
  const [error, setError] = useState<string | null>(null);
  useFocusEffect(
    useCallback(() => {
      let current = true;
      void api
        .list()
        .then((p) => {
          if (current) setProjects(p);
        })
        .catch((e) => {
          if (current) setError(e.message);
        });
      return () => {
        current = false;
      };
    }, [api]),
  );
  return (
    <Screen>
      <Button secondary label="Back to library" onPress={() => router.replace('/')} />
      <Text style={styles.h1}>Creator projects</Text>
      <Text style={styles.dim}>
        Private on this device. Open a completed script to start. Signing out
        hides these projects; it does not erase your footage.
      </Text>
      <ErrorText message={error} />
      {!projects.length && (
        <Text style={styles.body}>No local projects for this account.</Text>
      )}
      {projects.map((p) => (
        <Button
          key={p.id}
          secondary
          label={
            p.damaged ? 'Damaged manifest — media retained' : p.script.title
          }
          onPress={() =>
            router.push({
              pathname: '/studio/[project]',
              params: { project: p.id },
            })
          }
        />
      ))}
    </Screen>
  );
}
