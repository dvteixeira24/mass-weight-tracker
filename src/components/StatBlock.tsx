import { Text, Title } from '@mantine/core';

export default function StatBlock({
  caption,
  value,
  sub,
}: {
  caption: string;
  value: string;
  sub?: string;
}) {
  return (
    <div>
      <Title order={2} size="h3">
        {caption}
      </Title>
      <Text fz={28} mt={4} aria-live="polite">
        {value}
      </Text>
      {sub ? (
        <Text size="xs" c="dimmed" mt={2}>
          {sub}
        </Text>
      ) : null}
    </div>
  );
}
