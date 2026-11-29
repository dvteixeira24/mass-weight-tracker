import { Button, Group } from '@mantine/core';
import type { PeriodKey } from '../domain/weight';

const PERIODS: PeriodKey[] = ['7D', '30D', '3M', '6M', '1Y', 'All'];

export default function PeriodPicker({
  value,
  onChange,
}: {
  value: PeriodKey;
  onChange: (p: PeriodKey) => void;
}) {
  return (
    <Group grow wrap="nowrap" gap={6} mt="sm" role="group" aria-label="Period">
      {PERIODS.map((p) => (
        <Button
          key={p}
          type="button"
          size="xs"
          h={44}
          miw={0}
          px={0}
          fz={13}
          fw={p === value ? 700 : 400}
          variant={p === value ? 'filled' : 'default'}
          color="mass"
          aria-pressed={p === value}
          onClick={() => onChange(p)}
        >
          {p}
        </Button>
      ))}
    </Group>
  );
}
