import { useMemo } from 'react';
import { Alert, Box, Text, Title } from '@mantine/core';
import {
  formatSigned,
  gramsToDisplay,
  KG_PER_LB,
  type WeightRecord,
  type WeightUnit,
} from '../domain/weight';
import HistoryRow from '../components/HistoryRow';
import EmptyState from '../components/EmptyState';

export default function History({
  records,
  unit,
  onEdit,
  onAdd,
}: {
  records: WeightRecord[];
  unit: WeightUnit;
  onEdit: (r: WeightRecord) => void;
  onAdd: () => void;
}) {
  const sorted = useMemo(
    () => [...records].sort((a, b) => (a.date < b.date ? -1 : 1)),
    [records],
  );
  const groups = useMemo(() => {
    const map = new Map<string, WeightRecord[]>();
    [...sorted].reverse().forEach((r) => {
      const key = new Date(`${r.date}T12:00:00`).toLocaleDateString('en-GB', {
        month: 'long',
        year: 'numeric',
      });
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(r);
    });
    return [...map.entries()];
  }, [sorted]);

  if (sorted.length === 0) {
    return (
      <div>
        <Title order={1}>History</Title>
        <Alert color="gray" variant="light" role="status" mt="sm">
          Nothing logged yet. Your entries will appear here grouped by month.
        </Alert>
        <Box mt="md">
          <EmptyState onAdd={onAdd} />
        </Box>
      </div>
    );
  }

  const deltaFor = (index: number): string => {
    if (index <= 0) return 'First entry';
    const dKg = (sorted[index].weightGrams - sorted[index - 1].weightGrams) / 1000;
    const d = unit === 'lb' ? dKg / KG_PER_LB : dKg;
    void gramsToDisplay;
    return Math.abs(d) < 0.0005 ? `0.0 ${unit}` : formatSigned(d, unit);
  };

  return (
    <div>
      <Title order={1}>History</Title>
      <Text size="sm" c="dimmed" mt={4}>
        {sorted.length} {sorted.length === 1 ? 'entry' : 'entries'} · tap a row to edit
      </Text>
      {groups.map(([month, rows]) => (
        <Box component="section" key={month} aria-label={month}>
          <Text
            size="xs"
            c="dimmed"
            tt="uppercase"
            fw={600}
            mt="md"
            mb={6}
            style={{ letterSpacing: '0.12em' }}
          >
            {month}
          </Text>
          {rows.map((r) => {
            const idx = sorted.findIndex((x) => x.id === r.id);
            return (
              <HistoryRow
                key={r.id}
                date={r.date}
                weightGrams={r.weightGrams}
                unit={unit}
                deltaText={deltaFor(idx)}
                onOpen={() => onEdit(r)}
              />
            );
          })}
        </Box>
      ))}
    </div>
  );
}
