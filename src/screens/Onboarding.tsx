import { useState } from 'react';
import { Alert, Button, Group, Stack, Text, TextInput, Title } from '@mantine/core';
import { displayToGrams, todayLocal, type WeightUnit } from '../domain/weight';

export default function Onboarding({
  onDone,
}: {
  onDone: (unit: WeightUnit, initial?: { date: string; weightGrams: number }) => void;
}) {
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [weight, setWeight] = useState('');
  const [error, setError] = useState('');

  const start = () => {
    const t = weight.trim();
    if (!t) {
      onDone(unit);
      return;
    }
    const v = Number(t);
    if (!Number.isFinite(v) || v <= 0) {
      setError('Enter a finite weight above zero, or leave blank.');
      return;
    }
    try {
      onDone(unit, { date: todayLocal(), weightGrams: displayToGrams(v, unit) });
    } catch {
      setError('Enter a finite weight above zero, or leave blank.');
    }
  };

  return (
    <div>
      <Text size="xs" c="dimmed" tt="uppercase" style={{ letterSpacing: '0.12em' }}>
        Welcome
      </Text>
      <Title order={1} mt={4}>
        Start tracking
      </Title>
      <Text c="dimmed" size="sm">
        Private by design — entries stay in this browser unless you sign in.
      </Text>

      <Stack gap="sm" mt="md">
        <div>
          <Title order={2} size="h3" mb={8}>
            Units
          </Title>
          <Group grow role="group" aria-label="Units">
            {(['kg', 'lb'] as WeightUnit[]).map((u) => (
              <Button
                key={u}
                type="button"
                h={44}
                variant={unit === u ? 'filled' : 'default'}
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u === 'kg' ? 'Kilograms (kg)' : 'Pounds (lb)'}
              </Button>
            ))}
          </Group>
        </div>

        <TextInput
          label={`Today's weight (${unit}) — optional`}
          type="number"
          inputMode="decimal"
          min={1}
          max={1500}
          step="any"
          value={weight}
          onChange={(e) => setWeight(e.currentTarget.value)}
          placeholder="Leave blank to skip"
        />

        <Alert color="red" variant="light" role="alert" hidden={!error}>
          {error}
        </Alert>

        <Button onClick={start} h={44}>
          Start tracking
        </Button>
      </Stack>
    </div>
  );
}
