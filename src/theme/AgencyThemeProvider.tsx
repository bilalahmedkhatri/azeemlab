'use client';

import type { ReactNode } from 'react';
import { ThemeProvider, createTheme } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';

const agencyTheme = createTheme({
  palette: { mode: 'light', primary: { main: '#bd4f36', contrastText: '#ffffff' }, secondary: { main: '#0d5a4c', contrastText: '#ffffff' }, text: { primary: '#172023', secondary: '#596260' } },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    body1: { fontSize: 'var(--type-16)', lineHeight: 1.7 },
    body2: { fontSize: 'var(--type-14)', lineHeight: 1.6 },
    caption: { fontSize: 'var(--type-12)' },
    button: { textTransform: 'none', fontWeight: 700, fontSize: 'var(--type-14)' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiContainer: { styleOverrides: { root: {
      '&.MuiContainer-maxWidthLg, &.MuiContainer-maxWidthXl': { maxWidth: 'var(--site-content-width)' },
    } } },
    MuiButton: { styleOverrides: {
      root: ({ theme }) => ({ borderRadius: 14, padding: '12px 23px', fontSize: 'var(--type-14)', transition: theme.transitions.create(['background-color', 'border-color', 'color', 'box-shadow', 'filter', 'transform'], { duration: theme.transitions.duration.short, easing: theme.transitions.easing.easeInOut }), '& .MuiButton-endIcon svg': { transition: theme.transitions.create('transform', { duration: theme.transitions.duration.short }) }, '&:hover .MuiButton-endIcon svg': { transform: 'translate(3px, -2px)' }, '&:focus-visible': { outline: '3px solid #ff8063', outlineOffset: 3 }, '&:active': { transform: 'translateY(1px)', boxShadow: 'inset 0 3px 8px #0003 !important' } }),
      contained: { color: '#17110f', backgroundColor: '#ff7758', border: '1px solid #ec684b', boxShadow: 'inset 0 1px 0 #fff9, inset 0 -1px 0 #bb3c2480, 0 5px 11px #492d242e, 0 12px 26px #3b252022', '&:hover': { color: '#fff', backgroundColor: '#c64b32', borderColor: '#b6412a', boxShadow: 'inset 0 1px 0 #fffc, 0 8px 15px #492d2433, 0 17px 30px #3b252026', transform: 'translateY(-2px)' } },
      outlined: { color: '#172023', border: '1px solid #bdc6c0', backgroundColor: '#f4f7f3', boxShadow: 'inset 0 1px 0 #fff, 0 4px 9px #243c2f24, 0 10px 20px #243c2f12', '&:hover': { color: '#a43f29', borderColor: '#dc775e', backgroundColor: '#fff0e9', boxShadow: 'inset 0 1px 0 #fff, 0 7px 13px #243c2f28, 0 14px 25px #243c2f18', transform: 'translateY(-2px)' } },
      text: { color: '#172023', '&:hover': { color: '#a43f29', backgroundColor: '#fff0e9', transform: 'translateY(-2px)' } },
    } },
    MuiIconButton: { styleOverrides: { root: ({ theme }) => ({ transition: theme.transitions.create(['background-color', 'color', 'transform'], { duration: theme.transitions.duration.short }), '&:hover': { backgroundColor: '#ff8063', color: '#172023', transform: 'rotate(8deg) scale(1.08)' }, '&:active': { transform: 'scale(.94)' } }) } },
    MuiAccordion: { styleOverrides: { root: { '&:before': { display: 'none' } } } },
  },
});

export function AgencyThemeProvider({ children }: { children: ReactNode }) {
  return <AppRouterCacheProvider options={{ enableCssLayer: true }}><ThemeProvider theme={agencyTheme}>{children}</ThemeProvider></AppRouterCacheProvider>;
}
