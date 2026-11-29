import type { ReactNode } from 'react';
import { AppShell as MantineAppShell, Box, Group, Text } from '@mantine/core';

export default function AppShell({
  brandAction,
  children,
  nav,
}: {
  brandAction?: ReactNode;
  children: ReactNode;
  nav?: ReactNode;
}) {
  return (
    <MantineAppShell
      header={{ height: 64 }}
      footer={nav ? { height: 'calc(64px + env(safe-area-inset-bottom))' } : undefined}
      padding={0}
    >
      <MantineAppShell.Header style={{ background: 'var(--mass-bg)', border: 0 }}>
        <Group className="mass-column" h="100%" justify="space-between" pt={16} pb={8} wrap="nowrap">
          <Group gap={10} wrap="nowrap" aria-label="mass home">
            <Group gap={3} align="flex-end" aria-hidden="true" wrap="nowrap">
              <Box w={4} h={15} bg="mass.3" />
              <Box w={4} h={10} bg="mass.3" />
              <Box w={4} h={19} bg="mass.3" />
            </Group>
            <Text fz={24} fw={750} lh={1} style={{ letterSpacing: '-0.04em' }}>
              mass
              <Text span c="mass.3">
                .
              </Text>
            </Text>
          </Group>
          {brandAction}
        </Group>
      </MantineAppShell.Header>

      <MantineAppShell.Main>
        <div className="mass-column content">{children}</div>
      </MantineAppShell.Main>

      {nav ? (
        <MantineAppShell.Footer
          style={{
            background: 'var(--mass-bg)',
            borderColor: 'var(--mantine-color-default-border)',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          <div className="mass-column" style={{ paddingInline: 0 }}>
            {nav}
          </div>
        </MantineAppShell.Footer>
      ) : null}
    </MantineAppShell>
  );
}
