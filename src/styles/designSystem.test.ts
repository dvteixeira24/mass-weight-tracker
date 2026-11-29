import { describe, expect, test } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// Design-system guard: UI must be built from Mantine (@mantine/core, @mantine/charts),
// never from raw HTML controls. See design/COMPONENTS.md before adding a new UI element.
const RAW_CONTROL = /<\/?(button|input|select|textarea|table|dialog|a)[\s>]/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return path.endsWith('.tsx') && !path.endsWith('.test.tsx') ? [path] : [];
  });
}

describe('design system', () => {
  test('frontend uses Mantine controls instead of raw HTML controls', () => {
    const offenders = walk('src').flatMap((file) => {
      const source = readFileSync(file, 'utf8');
      const match = source.match(RAW_CONTROL);
      return match
        ? [`${relative('src', file).split(sep).join('/')}: ${match[0]}`]
        : [];
    });
    expect(offenders).toEqual([]);
  });
});
