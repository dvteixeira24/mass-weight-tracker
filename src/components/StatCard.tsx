import { Card, Text } from '@mantine/core';

export default function StatCard({
  caption,
  value,
  sub,
}: {
  caption: string;
  value: string;
  sub?: string;
}) {
  return (
    <Card withBorder padding="sm">
      <Text size="xs" c="dimmed" tt="uppercase" fw={600} style={{ letterSpacing: '0.12em' }}>
        {caption}
      </Text>
      <Text fz={22} mt={4} aria-live="polite">
        {value}
      </Text>
      {sub ? (
        <Text size="xs" c="dimmed" mt={2}>
          {sub}
        </Text>
      ) : null}
    </Card>
  );
}
