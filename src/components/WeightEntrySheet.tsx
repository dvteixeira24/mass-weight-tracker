import { useState } from 'react';
import { Alert, Button, Drawer, FocusTrap, Group, Stack, Text, TextInput, Title } from '@mantine/core';
import {
  displayToGrams,
  gramsToDisplay,
  isValidDateString,
  todayLocal,
  type WeightRecord,
  type WeightUnit,
} from '../domain/weight';

export interface SheetValue {
  record?: WeightRecord;
  conflictDate?: string;
}

export default function WeightEntrySheet({
  unit,
  last,
  initial,
  existingDates,
  onSave,
  onDelete,
  onClose,
}: {
  unit: WeightUnit;
  last?: WeightRecord;
  initial?: WeightRecord;
  existingDates: Set<string>;
  onSave: (entry: { id?: string; date: string; weightGrams: number }) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}) {
  const [initialWeight] = useState(
    initial ? gramsToDisplay(initial.weightGrams, unit).toFixed(1) : '',
  );
  const [initialDate] = useState(initial?.date ?? todayLocal());
  const [weight, setWeight] = useState(initialWeight);
  const [date, setDate] = useState(initialDate);
  const [error, setError] = useState('');
  const [confirmReplace, setConfirmReplace] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const dirty = weight !== initialWeight || date !== initialDate;

  const close = () => {
    if (!dirty) onClose();
  };

  const submit = (force = false) => {
    const v = Number(weight);
    if (!Number.isFinite(v) || v <= 0) {
      setError('Enter a finite weight above zero.');
      return;
    }
    if (!isValidDateString(date)) {
      setError('Enter a valid date.');
      return;
    }
    if (date > todayLocal()) {
      setError('Future dates are not allowed.');
      return;
    }
    let grams: number;
    try {
      grams = displayToGrams(v, unit);
    } catch {
      setError('Enter a finite weight above zero.');
      return;
    }
    const collides =
      existingDates.has(date) && (!initial || initial.date !== date);
    if (collides && !force) {
      setConfirmReplace(true);
      return;
    }
    onSave({ id: initial?.id, date, weightGrams: grams });
  };

  return (
    <Drawer
      opened
      onClose={close}
      position="bottom"
      size="auto"
      padding="md"
      withCloseButton={false}
      closeOnClickOutside={!dirty}
      closeOnEscape={!dirty}
      overlayProps={{ backgroundOpacity: 0.6 }}
      classNames={{ content: 'sheet' }}
      styles={{ content: { height: 'auto', maxHeight: '92dvh', borderRadius: '3px 3px 0 0' } }}
      title={<Title order={2}>{initial ? 'Edit entry' : 'Log weight'}</Title>}
    >
      <Stack gap="sm">
        {/* Keep focus in the dialog without opening the keyboard over the sheet. */}
        <FocusTrap.InitialFocus />
        {last && !initial ? (
          <Text size="xs" c="dimmed">
            Last entry: {last.date} — {gramsToDisplay(last.weightGrams, unit).toFixed(1)} {unit}
          </Text>
        ) : null}

        <TextInput
          label={`Weight (${unit})`}
          type="number"
          inputMode="decimal"
          min={1}
          max={1500}
          step="any"
          value={weight}
          onChange={(e) => setWeight(e.currentTarget.value)}
          placeholder={`e.g. ${unit === 'kg' ? '70.5' : '155.3'}`}
        />
        <TextInput
          label="Date"
          type="date"
          value={date}
          max={todayLocal()}
          onChange={(e) => setDate(e.currentTarget.value)}
        />

        <Text c="red" size="sm" role="alert" mih={20}>
          {error}
        </Text>

        {confirmReplace ? (
          <Alert color="red" variant="light" role="alert" title="Replace this entry?">
            An entry for {date} already exists. Replace it?
            <Group mt="sm" grow>
              <Button variant="default" onClick={() => setConfirmReplace(false)}>
                Keep existing
              </Button>
              <Button onClick={() => submit(true)}>Replace</Button>
            </Group>
          </Alert>
        ) : null}

        {initial && onDelete ? (
          <Group grow>
            {confirmDelete ? (
              <>
                <Button variant="default" onClick={() => setConfirmDelete(false)}>
                  Keep
                </Button>
                <Button color="red" variant="outline" onClick={() => onDelete(initial.id)}>
                  Delete entry
                </Button>
              </>
            ) : (
              <Button color="red" variant="outline" onClick={() => setConfirmDelete(true)}>
                Delete
              </Button>
            )}
          </Group>
        ) : null}

        <Group grow>
          <Button variant="default" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => submit()}>Save</Button>
        </Group>
      </Stack>
    </Drawer>
  );
}
