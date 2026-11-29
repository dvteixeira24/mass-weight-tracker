import { Box, Group, Text, UnstyledButton } from '@mantine/core';
import { formatWeight, type WeightUnit } from '../domain/weight';

export default function HistoryRow({
  date,
  weightGrams,
  unit,
  deltaText,
  onOpen,
}: {
  date: string;
  weightGrams: number;
  unit: WeightUnit;
  deltaText: string;
  onOpen: () => void;
}) {
  const d = new Date(`${date}T12:00:00`);
  const day = d.toLocaleDateString('en-GB', { day: '2-digit' });
  const weekday = d.toLocaleDateString('en-GB', { weekday: 'long' });
  return (
    <UnstyledButton
      type="button"
      className="history-row"
      onClick={onOpen}
      aria-label={`Edit entry ${date}`}
      w="100%"
      p={10}
      mb={6}
    >
      <Group justify="space-between" wrap="nowrap">
        <Group gap={6} align="baseline" wrap="nowrap">
          <Text fz={20} fw={700}>
            {day}
          </Text>
          <Text size="xs" c="dimmed">
            {weekday} · {date}
          </Text>
        </Group>
        <Box ta="right">
          <Text fw={500}>{formatWeight(weightGrams, unit)}</Text>
          <Text size="xs" c="dimmed">
            {deltaText}
          </Text>
        </Box>
      </Group>
    </UnstyledButton>
  );
}
