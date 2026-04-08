import { createTheme, createThemeContract } from '@vanilla-extract/css';

export const vars = createThemeContract({
  colors: {
    backgroundMain: null,
    backgroundPanel: null,
    backgroundPanelHover: null,
    textMain: null,
    textMuted: null,
    primary: null,
    primaryHover: null,
    border: null,
    danger: null,
    success: null,
    panelBacklog: null,
    panelFocus: null,
    panelCompleted: null,
    panelFocusHover: null,
  },
  shadows: {
    panel: null,
    drag: null,
  },
  space: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },
  radii: {
    sm: null,
    md: null,
    lg: null,
    full: null,
  }
});

const sharedTokens = {
  space: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  radii: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  }
};

export const darkTheme = createTheme(vars, {
  colors: {
    backgroundMain: '#0A0E17', // Midnight Blue deep
    backgroundPanel: '#131A2A', // Light Midnight for panels
    backgroundPanelHover: '#1A2438',
    textMain: '#F8FAFC',
    textMuted: '#94A3B8',
    primary: '#38BDF8', // Bright blue/cyan accent
    primaryHover: '#7DD3FC',
    border: '#1E293B',
    danger: '#EF4444',
    success: '#10B981',
    panelBacklog: '#0F172A',
    panelFocus: '#0A2540',
    panelCompleted: '#052E1B',
    panelFocusHover: '#0C2E4A',
  },
  shadows: {
    panel: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.5)',
    drag: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)',
  },
  ...sharedTokens
});

export const lightTheme = createTheme(vars, {
  colors: {
    backgroundMain: '#F8FAFC', // Slate 50
    backgroundPanel: '#FFFFFF',
    backgroundPanelHover: '#F1F5F9', // Slate 100
    textMain: '#0F172A',
    textMuted: '#64748B',
    primary: '#0284C7', // Darker blue accent
    primaryHover: '#0369A1',
    border: '#E2E8F0',
    danger: '#DC2626',
    success: '#059669',
    panelBacklog: '#F8FAFC',
    panelFocus: '#F0F9FF',
    panelCompleted: '#ECFDF5',
    panelFocusHover: '#E0F2FE',
  },
  shadows: {
    panel: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
    drag: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  },
  ...sharedTokens
});
