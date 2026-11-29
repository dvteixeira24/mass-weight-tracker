import { Text } from '@mantine/core';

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
      <Text size="sm" fw={700}>
        {caption}
      </Text>
      <Text fz={28} lh={1.15} mt={2} aria-live="polite">
        {value}
      </Text>
      {sub ? (
        <Text fz={11} c="dimmed" mt={2}>
          {sub}
        </Text>
      ) : null}
    </div>
  );
}
