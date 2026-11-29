import { createTheme, type CSSVariablesResolver } from '@mantine/core';

// Single source of truth for the visual identity. Tokens mirror design/tokens.css;
// change both together (design/COMPONENTS.md explains the mapping).
export const theme = createTheme({
  primaryColor: 'mass',
  primaryShade: 3,
  autoContrast: true,
  black: '#172017',
  defaultRadius: 'xs',
  fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  headings: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontWeight: '400',
    sizes: {
      h1: { fontSize: '2.5rem', lineHeight: '1.05', fontWeight: '400' },
      h2: { fontSize: '1.5rem', lineHeight: '1.15', fontWeight: '400' },
      h3: { fontSize: '1.125rem', lineHeight: '1.2', fontWeight: '400' },
    },
  },
  radius: { xs: '3px', sm: '6px', md: '8px', lg: '12px', xl: '16px' },
  colors: {
    mass: [
      '#f4ffe3',
      '#ecfbd2',
      '#ddf6ae',
      '#c5f17c',
      '#b4e95f',
      '#a2da4b',
      '#8bbc3a',
      '#71952f',
      '#587226',
      '#40531c',
    ],
    dark: [
      '#f2f3eb',
      '#dde2d6',
      '#b7c0b6',
      '#a0aba1',
      '#343d35',
      '#2e372f',
      '#252e28',
      '#1d2420',
      '#151917',
      '#0f1210',
    ],
  },
});

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {},
  dark: {
    '--mantine-color-body': '#1d2420',
    '--mantine-color-text': '#f2f3eb',
    '--mantine-color-dimmed': '#a0aba1',
    '--mantine-color-placeholder': '#77877a',
    '--mantine-color-anchor': '#c5f17c',
    '--mantine-color-default': '#252e28',
    '--mantine-color-default-hover': '#2e372f',
    '--mantine-color-default-color': '#f2f3eb',
    '--mantine-color-default-border': '#343d35',
    '--mantine-color-error': '#e9a49b',
    '--mantine-color-red-filled': '#e9a49b',
    '--mantine-color-red-filled-hover': '#d99087',
    '--mantine-color-red-contrast': '#172017',
    '--mantine-primary-color-contrast': '#172017',
    '--mantine-color-mass-contrast': '#172017',
  },
});
