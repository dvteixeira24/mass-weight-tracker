import { Button, Text, Title } from '@mantine/core';

export default function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div>
      <Title order={2} mb={4}>
        No measurements yet
      </Title>
      <Text c="dimmed" size="sm">
        Tap below to log your first weight.
      </Text>
      <Button mt="md" onClick={onAdd}>
        Add entry
      </Button>
    </div>
  );
}
