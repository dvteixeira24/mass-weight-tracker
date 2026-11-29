import { useMemo, useState } from 'react';
import { Button, Card, Group, SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core';
import { filterByRange, toCsv, todayLocal, type WeightRecord, type WeightUnit } from '../domain/weight';
import ConfirmDialog from '../components/ConfirmDialog';

export interface SettingsProps {
  records: WeightRecord[];
  unit: WeightUnit;
  storageBlocked: boolean;
  onUnit: (u: WeightUnit) => void;
  onClear: () => void;
  sync: {
    status: 'signed-out' | 'syncing' | 'idle' | 'error';
    email?: string;
    lastSyncedAt?: number;
    onSyncNow: () => void;
    onSignOut: () => void;
    onDeleteAccount: () => void;
  };
}

function SectionLabel({ children }: { children: string }) {
  return (
    <Text size="xs" c="dimmed" tt="uppercase" fw={600} style={{ letterSpacing: '0.12em' }}>
      {children}
    </Text>
  );
}

export default function Settings({ records, unit, storageBlocked, onUnit, onClear, sync }: SettingsProps) {
  const [confirming, setConfirming] = useState<'entries' | 'account' | null>(null);
  const earliest = useMemo(
    () => [...records].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))[0]?.date ?? '',
    [records],
  );
  const [from, setFrom] = useState(earliest);
  const [to, setTo] = useState(todayLocal());
  const ranged = useMemo(() => filterByRange(records, from, to), [records, from, to]);
  const rangeValid = !from || !to || from <= to;
  const canExport = records.length > 0 && rangeValid && ranged.length > 0;

  const download = () => {
    const csv = toCsv(ranged, unit);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mass-weight-export-${from || 'all'}_${to || 'all'}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <Title order={1}>Settings</Title>

      <Stack gap="xs" mt="sm">
        <Card withBorder padding="sm">
          <SectionLabel>Units</SectionLabel>
          <Text size="xs" c="dimmed" mt={2}>
            Switching units never changes stored values.
          </Text>
          <Group grow gap={8} mt="sm" role="group" aria-label="Units">
            {(['kg', 'lb'] as WeightUnit[]).map((u) => (
              <Button
                key={u}
                type="button"
                h={44}
                variant={unit === u ? 'filled' : 'default'}
                aria-pressed={unit === u}
                onClick={() => onUnit(u)}
              >
                {u}
              </Button>
            ))}
          </Group>
        </Card>

        <Card withBorder padding="sm">
          <SectionLabel>Account &amp; sync</SectionLabel>
          {sync.status === 'signed-out' ? (
            <>
              <Text size="xs" c="dimmed" mt={2}>
                Entries stay on this device. Sign in to use them on all your devices.
              </Text>
              <Button component="a" href="/api/auth/google" mt="sm" h={44} fullWidth>
                Sign in with Google
              </Button>
            </>
          ) : (
            <>
              <Text size="xs" c="dimmed" mt={2}>
                Signed in as {sync.email ?? 'your Google account'}.
              </Text>
              <Text size="xs" c="dimmed" mt={2} role={sync.status === 'error' ? 'alert' : 'status'}>
                {sync.status === 'syncing'
                  ? 'Syncing…'
                  : sync.status === 'error'
                    ? 'Not synced — will retry when you are online.'
                    : sync.lastSyncedAt
                      ? `Last synced ${new Date(sync.lastSyncedAt).toLocaleString()}.`
                      : 'Not synced yet.'}
              </Text>
              <Group mt="sm" grow gap={8}>
                <Button variant="default" onClick={sync.onSyncNow}>
                  Sync now
                </Button>
                <Button variant="default" onClick={sync.onSignOut}>
                  Sign out
                </Button>
              </Group>
              <Button color="red" variant="outline" mt="xs" fullWidth onClick={() => setConfirming('account')}>
                Delete account and cloud data
              </Button>
            </>
          )}
        </Card>

        <Card withBorder padding="sm">
          <SectionLabel>Backup</SectionLabel>
          <Text size="xs" c="dimmed" mt={2}>
            Export weight entries as CSV (date, kg, lb — oldest first).
          </Text>
          <SimpleGrid cols={2} spacing={8} mt="sm">
            <TextInput
              label="From"
              type="date"
              max={todayLocal()}
              value={from}
              onChange={(e) => setFrom(e.currentTarget.value)}
            />
            <TextInput
              label="To"
              type="date"
              max={todayLocal()}
              value={to}
              onChange={(e) => setTo(e.currentTarget.value)}
            />
          </SimpleGrid>
          <Text size="xs" c="dimmed" mt="xs" role={rangeValid ? undefined : 'alert'}>
            {rangeValid
              ? `${ranged.length} ${ranged.length === 1 ? 'entry' : 'entries'} in range. Leave a date empty for no limit.`
              : 'Start date must be on or before end date.'}
          </Text>
          <Button mt="sm" h={44} onClick={download} disabled={!canExport}>
            Export CSV
          </Button>
        </Card>

        <Card withBorder padding="sm">
          <SectionLabel>Storage</SectionLabel>
          <Text size="xs" c="dimmed" mt={2} role={storageBlocked ? 'alert' : undefined}>
            {storageBlocked
              ? 'Browser storage is blocked — entries cannot be saved on this device. Nothing was deleted.'
              : sync.status === 'signed-out'
                ? 'Entries live only in this browser/device (localStorage). They can be cleared by the browser and do not sync. Keep a CSV backup.'
                : "Entries are saved in this browser and synced to this app's Cloudflare database for your Google account. Sign out or delete the account to stop syncing."}
          </Text>
        </Card>

        <Card withBorder padding="sm">
          <SectionLabel>Delete</SectionLabel>
          <Button color="red" variant="outline" mt="sm" fullWidth onClick={() => setConfirming('entries')}>
            Delete all entries
          </Button>
        </Card>
      </Stack>

      {confirming === 'entries' ? (
        <ConfirmDialog
          title="Delete all entries?"
          body={
            <p>
              This removes all weight entries from this browser. Your unit preference is kept. Consider
              exporting CSV first.
            </p>
          }
          confirmLabel="Delete everything"
          onCancel={() => setConfirming(null)}
          onConfirm={() => {
            onClear();
            setConfirming(null);
          }}
        />
      ) : null}
      {confirming === 'account' ? (
        <ConfirmDialog
          title="Delete account and cloud data?"
          body={
            <p>
              Removes your synced entries and sign-in from the server. Entries on this device are kept. You
              can sign in again later.
            </p>
          }
          confirmLabel="Delete cloud data"
          onCancel={() => setConfirming(null)}
          onConfirm={() => {
            void sync.onDeleteAccount();
            setConfirming(null);
          }}
        />
      ) : null}
    </div>
  );
}
