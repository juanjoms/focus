import { globalStyle } from '@vanilla-extract/css';
import { vars } from './theme.css';

globalStyle('body', {
  margin: 0,
  padding: 0,
  fontFamily: 'var(--font-geist-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  backgroundColor: vars.colors.backgroundMain,
  color: vars.colors.textMain,
  minHeight: '100vh',
  transition: 'background-color 0.2s ease, color 0.2s ease',
});

globalStyle('*', {
  boxSizing: 'border-box',
});

globalStyle('button, input', {
  fontFamily: 'inherit',
});
