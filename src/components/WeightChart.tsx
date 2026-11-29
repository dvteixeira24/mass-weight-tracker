import { LineChart } from '@mantine/charts';
import { Accordion, Card, Table, Text } from '@mantine/core';
import { gramsToDisplay, type WeightRecord, type WeightUnit } from '../domain/weight';

function parseLocal(date: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

function shortDate(date: string): string {
  return parseLocal(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export default function WeightChart({
  entries,
  unit,
}: {
  entries: WeightRecord[];
  unit: WeightUnit;
}) {
  if (entries.length < 2) {
    return (
      <Card withBorder padding="sm" mt="sm" className="chart-wrap">
        <Text size="xs" c="dimmed" tt="uppercase" fw={600} style={{ letterSpacing: '0.12em' }}>
          Weight trend
        </Text>
        <Text size="sm" c="dimmed" mt="xs">
          {entries.length === 0
            ? 'No measurements in this period. Add your first entry to start the trend.'
            : 'Only one measurement in this period. Add another day to draw the trend.'}
        </Text>
      </Card>
    );
  }

  const values = entries.map((r) => Number(gramsToDisplay(r.weightGrams, unit).toFixed(1)));
  const data = entries.map((r, i) => ({ date: shortDate(r.date), weight: values[i] }));

  return (
    <Card withBorder padding="sm" mt="sm" className="chart-wrap">
      <Text size="xs" c="dimmed" tt="uppercase" fw={600} style={{ letterSpacing: '0.12em' }}>
        Weight trend
      </Text>
      <LineChart
        h={190}
        mt="xs"
        data={data}
        dataKey="date"
        series={[{ name: 'weight', label: `Weight (${unit})`, color: 'mass.3' }]}
        curveType="linear"
        strokeWidth={2.5}
        withDots
        dotProps={{ r: 2.5, fill: 'var(--mass-accent)', strokeWidth: 0 }}
        activeDotProps={{ r: 4.5, strokeWidth: 0 }}
        gridAxis="y"
        tickLine="none"
        gridColor="dark.4"
        textColor="dimmed"
        unit={` ${unit}`}
        valueFormatter={(v) => v.toFixed(1)}
        yAxisProps={{
          domain: ['auto', 'auto'],
          width: 56,
          tickMargin: 4,
          tick: { fontSize: 10, fill: 'var(--mantine-color-dimmed)' },
        }}
        xAxisProps={{
          tickMargin: 8,
          minTickGap: 24,
          tick: { fontSize: 10, fill: 'var(--mantine-color-dimmed)' },
        }}
      />
      <Accordion variant="default" mt="xs">
        <Accordion.Item value="data">
          <Accordion.Control>Data table</Accordion.Control>
          <Accordion.Panel>
            <Table>
              <Table.Caption className="sr-only">Weight entries in period</Table.Caption>
              <Table.Tbody>
                {entries.map((r, i) => (
                  <Table.Tr key={r.id}>
                    <Table.Td>{r.date}</Table.Td>
                    <Table.Td ta="right">
                      {values[i].toFixed(1)} {unit}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </Card>
  );
}
