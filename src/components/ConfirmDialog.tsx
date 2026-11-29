import type { ReactNode } from 'react';
import { Box, Button, Group, Modal } from '@mantine/core';

export default function ConfirmDialog({
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  body: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Modal
      opened
      onClose={onCancel}
      title={title}
      centered
      overlayProps={{ backgroundOpacity: 0.6 }}
    >
      <Box c="dimmed" fz="sm">
        {body}
      </Box>
      <Group mt="md" grow>
        <Button variant="default" onClick={onCancel}>
          Cancel
        </Button>
        <Button color="red" variant="outline" onClick={onConfirm} data-autofocus>
          {confirmLabel}
        </Button>
      </Group>
    </Modal>
  );
}
