import { Button, Card, Text, Title } from '@mantine/core';

export default function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <Card withBorder padding="lg" ta="center">
      <Title order={2} mb={4}>
        No measurements yet
      </Title>
      <Text c="dimmed" size="sm">
        Tap below to log your first weight.
      </Text>
      <Button mt="md" onClick={onAdd}>
        Add entry
      </Button>
    </Card>
  );
}
