import { Button, Group, Text, UnstyledButton } from '@mantine/core';
import type { Screen } from '../hooks/useWeightStore';

export default function BottomNav({
  screen,
  onNavigate,
  onAdd,
}: {
  screen: Screen;
  onNavigate: (s: Screen) => void;
  onAdd: () => void;
}) {
  return (
    <Group component="nav" aria-label="Primary" gap={8} wrap="nowrap" align="stretch" h={64} py={8}>
      <UnstyledButton
        type="button"
        aria-current={screen === 'overview' ? 'page' : undefined}
        onClick={() => onNavigate('overview')}
        style={{ flex: 1, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Text size="xs" c={screen === 'overview' ? undefined : 'dimmed'}>
          Overview
        </Text>
      </UnstyledButton>
      <Button
        type="button"
        className="add"
        aria-label="Log weight"
        onClick={onAdd}
        color="mass"
        h="100%"
        w={64}
        p={0}
        fz={24}
        fw={700}
        style={{ flex: '0 0 64px' }}
      >
        +
      </Button>
      <UnstyledButton
        type="button"
        aria-current={screen === 'history' ? 'page' : undefined}
        onClick={() => onNavigate('history')}
        style={{ flex: 1, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Text size="xs" c={screen === 'history' ? undefined : 'dimmed'}>
          History
        </Text>
      </UnstyledButton>
    </Group>
  );
}
