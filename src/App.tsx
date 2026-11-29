import { useCallback, useState } from 'react';
import { ActionIcon, Alert, MantineProvider } from '@mantine/core';
import AppShell from './components/AppShell';
import BottomNav from './components/BottomNav';
import WeightEntrySheet from './components/WeightEntrySheet';
import Onboarding from './screens/Onboarding';
import Overview from './screens/Overview';
import History from './screens/History';
import Settings from './screens/Settings';
import { useWeightStore, type Screen } from './hooks/useWeightStore';
import { useSync } from './hooks/useSync';
import { cssVariablesResolver, theme } from './theme';
import type { WeightRecord } from './domain/weight';

export default function App() {
  return (
    <MantineProvider theme={theme} forceColorScheme="dark" cssVariablesResolver={cssVariablesResolver}>
      <AppBody />
    </MantineProvider>
  );
}

function AppBody() {
  const store = useWeightStore();
  const sync = useSync(store);
  const [screen, setScreen] = useState<Screen>('overview');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<WeightRecord | undefined>(undefined);

  const openAdd = useCallback(() => {
    setEditing(undefined);
    setSheetOpen(true);
  }, []);
  const openEdit = useCallback((r: WeightRecord) => {
    setEditing(r);
    setSheetOpen(true);
  }, []);

  if (!store.data.preferences.onboardingComplete) {
    return (
      <AppShell>
        <Onboarding
          onDone={(unit, initial) => {
            const unitFirst =
              unit === store.data.preferences.unit
                ? store.data
                : { ...store.data, preferences: { ...store.data.preferences, unit } };
            // apply unit then complete
            if (unit !== store.data.preferences.unit) store.setUnit(unit);
            void unitFirst;
            store.completeOnboarding(initial);
          }}
        />
        {store.blocked ? (
          <Alert color="red" variant="light" role="alert" mt="sm">
            Browser storage is blocked — entries will not persist, but the app keeps working.
          </Alert>
        ) : null}
      </AppShell>
    );
  }

  const existingDates = new Set(store.data.records.map((r) => r.date));
  const unit = store.data.preferences.unit;

  return (
    <AppShell
      brandAction={
        <ActionIcon
          type="button"
          variant="default"
          size={44}
          aria-label="Open settings"
          onClick={() => setScreen('settings')}
        >
          ⚙
        </ActionIcon>
      }
      nav={<BottomNav screen={screen === 'settings' ? 'overview' : screen} onNavigate={setScreen} onAdd={openAdd} />}
    >
      {store.notice ? (
        <Alert
          color="gray"
          variant="light"
          role="status"
          withCloseButton
          closeButtonLabel="Dismiss"
          onClose={() => store.setNotice(null)}
          mb="xs"
        >
          {store.notice}
        </Alert>
      ) : null}
      {store.blocked ? (
        <Alert color="red" variant="light" role="alert" mb="xs">
          Browser storage is blocked — changes will not persist. Nothing was deleted.
        </Alert>
      ) : null}
      {screen === 'overview' ? (
        <Overview
          records={store.data.records}
          unit={unit}
          onAdd={openAdd}
          onOpenHistory={() => setScreen('history')}
          onEdit={openEdit}
        />
      ) : null}
      {screen === 'history' ? (
        <History records={store.data.records} unit={unit} onEdit={openEdit} onAdd={openAdd} />
      ) : null}
      {screen === 'settings' ? (
        <Settings
          records={store.data.records}
          unit={unit}
          storageBlocked={store.blocked}
          onUnit={store.setUnit}
          onClear={sync.clearAll}
          sync={{
            status: sync.status,
            email: sync.me?.email,
            lastSyncedAt: sync.lastSyncedAt,
            onSyncNow: sync.syncNow,
            onSignOut: sync.signOut,
            onDeleteAccount: sync.deleteAccount,
          }}
        />
      ) : null}
      {sheetOpen ? (
        <WeightEntrySheet
          unit={unit}
          last={[...store.data.records].sort((a, b) => (a.date < b.date ? -1 : 1)).at(-1)}
          initial={editing}
          existingDates={existingDates}
          onClose={() => {
            setSheetOpen(false);
            setEditing(undefined);
          }}
          onSave={(entry) => {
            try {
              store.upsert(entry);
            } catch {
              return;
            }
            setSheetOpen(false);
            setEditing(undefined);
            setScreen('overview');
          }}
          onDelete={(id) => {
            store.remove(id);
            setSheetOpen(false);
            setEditing(undefined);
          }}
        />
      ) : null}
    </AppShell>
  );
}
