import { useMemo, useState } from 'react';
import { Box, Button, Card, Group, SimpleGrid, Text, Title, UnstyledButton } from '@mantine/core';
import {
  filterByPeriod,
  formatSigned,
  formatWeight,
  periodStats,
  todayLocal,
  type PeriodKey,
  type WeightRecord,
  type WeightUnit,
} from '../domain/weight';
import PeriodPicker from '../components/PeriodPicker';
import StatCard from '../components/StatCard';
import WeightChart from '../components/WeightChart';
import EmptyState from '../components/EmptyState';

const PERIOD_LABEL: Record<PeriodKey, string> = {
  '7D': '7 days',
  '30D': '30 days',
  '3M': '90 days (3M)',
  '6M': '180 days (6M)',
  '1Y': '365 days',
  All: 'all entries',
};

function Eyebrow({ children }: { children: string }) {
  return (
    <Text size="xs" c="dimmed" tt="uppercase" style={{ letterSpacing: '0.12em' }}>
      {children}
    </Text>
  );
}

export default function Overview({
  records,
  unit,
  onAdd,
  onOpenHistory,
  onEdit,
}: {
  records: WeightRecord[];
  unit: WeightUnit;
  onAdd: () => void;
  onOpenHistory: () => void;
  onEdit: (r: WeightRecord) => void;
}) {
  const [period, setPeriod] = useState<PeriodKey>('3M');
  const today = todayLocal();
  const within = useMemo(() => filterByPeriod(records, period, today), [records, period, today]);
  const stats = useMemo(() => periodStats(within, unit), [within, unit]);
  const sorted = useMemo(
    () => [...records].sort((a, b) => (a.date < b.date ? -1 : 1)),
    [records],
  );
  const latest = sorted[sorted.length - 1];
  const prev = sorted[sorted.length - 2];

  const dateLabel = new Date()
    .toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })
    .toUpperCase();

  if (records.length === 0) {
    return (
      <div>
        <Eyebrow>{dateLabel}</Eyebrow>
        <Title order={1} mt={4}>
          Your progress
        </Title>
        <Box mt="md">
          <EmptyState onAdd={onAdd} />
        </Box>
      </div>
    );
  }

  const prevDelta =
    latest && prev ? (latest.weightGrams - prev.weightGrams) / 1000 / (unit === 'lb' ? 0.45359237 : 1) : null;

  return (
    <div>
      <Eyebrow>{dateLabel}</Eyebrow>
      <Title order={1} mt={4}>
        Your progress
      </Title>

      <Card withBorder padding="sm" mt="sm">
        <Eyebrow>Latest weight</Eyebrow>
        <Text fz={44} lh={1.1} style={{ fontFamily: 'var(--mass-editorial-font)' }}>
          {latest ? formatWeight(latest.weightGrams, unit).replace(` ${unit}`, '') : '—'}{' '}
          <Text span fz={18} c="mass.3">
            {unit}
          </Text>
        </Text>
        <Text size="xs" c="dimmed">
          {latest ? `Last recorded on ${latest.date}` : 'No entries yet.'}
        </Text>
      </Card>

      <SimpleGrid cols={2} spacing={8} my="sm">
        <StatCard
          caption={`Total · ${period}`}
          value={stats ? formatSigned(stats.totalChange, unit) : '—'}
          sub={stats ? `${stats.count} entries · ${PERIOD_LABEL[period]}` : 'Need 2 dated entries'}
        />
        <StatCard
          caption="Per week"
          value={stats ? formatSigned(stats.perWeek, unit) : '—'}
          sub={stats ? `${stats.elapsedDays}d elapsed` : 'No rate yet'}
        />
      </SimpleGrid>

      <PeriodPicker value={period} onChange={setPeriod} />
      <WeightChart entries={within} unit={unit} />

      <Card withBorder padding="sm" mt="sm">
        <Eyebrow>Recent entry</Eyebrow>
        {latest ? (
          <UnstyledButton
            onClick={onOpenHistory}
            w="100%"
            ta="left"
            mt={4}
            aria-label={`Open history, latest ${latest.date}`}
          >
            <Text fz={18}>
              {formatWeight(latest.weightGrams, unit)} · {latest.date}
            </Text>
            <Text size="sm" c="dimmed">
              {prevDelta === null ? 'First entry' : formatSigned(prevDelta, unit)}
            </Text>
          </UnstyledButton>
        ) : null}
        <Group mt={8}>
          <Button variant="default" onClick={() => latest && onEdit(latest)}>
            Edit latest
          </Button>
        </Group>
      </Card>
    </div>
  );
}
