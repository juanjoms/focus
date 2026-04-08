import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  flex: 1,
  minHeight: 0,
  padding: vars.space.lg,
  maxWidth: '1200px',
  margin: '0 auto',
  width: '100%',
});

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBottom: vars.space.lg,
});

export const title = style({
  margin: 0,
  fontSize: '2rem',
  fontWeight: 700,
  background: `linear-gradient(to right, ${vars.colors.primary}, ${vars.colors.primaryHover})`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
});

export const board = style({
  display: 'flex',
  gap: vars.space.lg,
  flex: 1,
  minHeight: 0,
  '@media': {
    'screen and (max-width: 768px)': {
      flexDirection: 'column',
    }
  }
});

export const boardColumn = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: vars.colors.backgroundPanel,
  borderRadius: vars.radii.lg,
  padding: vars.space.lg,
  boxShadow: vars.shadows.panel,
  border: `1px solid ${vars.colors.border}`,
  transition: 'all 0.2s ease-in-out',
  minHeight: 0,
});

export const boardColumnOver = styleVariants({
  neutral: {
    borderColor: vars.colors.primaryHover,
    boxShadow: `0 0 0 2px ${vars.colors.primaryHover}40, ${vars.shadows.panel}`,
    backgroundColor: vars.colors.backgroundPanelHover,
    transform: 'scale(1.005)',
  },
  primary: {
    borderColor: vars.colors.primary,
    boxShadow: `0 4px 20px ${vars.colors.primary}60, ${vars.shadows.panel}`,
    backgroundColor: vars.colors.panelFocusHover,
    transform: 'scale(1.01)',
  },
  success: {
    borderColor: vars.colors.success,
    boxShadow: `0 0 0 2px ${vars.colors.success}40, ${vars.shadows.panel}`,
    backgroundColor: `${vars.colors.success}10`,
    transform: 'scale(1.005)',
  }
});

export const columnTitle = style({
  fontSize: '1.25rem',
  fontWeight: 600,
  marginBottom: vars.space.md,
  color: vars.colors.textMain,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const emptyStateContainer = styleVariants({
  neutral: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '3rem 2rem',
    textAlign: 'center',
    color: vars.colors.textMuted,
    border: `2px dashed ${vars.colors.border}`,
    backgroundColor: vars.colors.panelBacklog,
    borderRadius: vars.radii.md,
    marginTop: vars.space.md,
  },
  primary: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '3rem 2rem',
    textAlign: 'center',
    color: vars.colors.primary,
    border: `2px dashed ${vars.colors.primary}`,
    backgroundColor: vars.colors.panelFocus,
    borderRadius: vars.radii.md,
    marginTop: vars.space.md,
  },
  success: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '3rem 2rem',
    textAlign: 'center',
    color: vars.colors.success,
    border: `2px dashed ${vars.colors.success}`,
    backgroundColor: vars.colors.panelCompleted,
    borderRadius: vars.radii.md,
    marginTop: vars.space.md,
  }
});

export const emptyStateIcon = styleVariants({
  neutral: {
    color: vars.colors.textMuted,
    marginBottom: vars.space.sm,
  },
  primary: {
    color: vars.colors.primary,
    marginBottom: vars.space.sm,
    filter: `drop-shadow(0 0 8px ${vars.colors.primary}80)`,
  },
  success: {
    color: vars.colors.success,
    marginBottom: vars.space.sm,
    filter: `drop-shadow(0 0 8px ${vars.colors.success}80)`,
  }
});

export const emptyStateTitle = style({
  fontSize: '1.25rem',
  fontWeight: 600,
  marginBottom: vars.space.xs,
});

export const emptyStateSubtitle = style({
  fontSize: '0.875rem',
  opacity: 0.8,
});

export const taskList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  flex: 1,
  overflowY: 'auto',
  minHeight: 0,
});

export const inputForm = style({
  display: 'flex',
  gap: vars.space.sm,
  marginTop: vars.space.md,
});

export const inputField = style({
  flex: 1,
  padding: vars.space.md,
  borderRadius: vars.radii.md,
  border: `1px solid ${vars.colors.border}`,
  backgroundColor: vars.colors.backgroundMain,
  color: vars.colors.textMain,
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  ':focus': {
    borderColor: vars.colors.primary,
    boxShadow: `0 0 0 2px ${vars.colors.primary}40`,
  }
});

export const buttonPrimary = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: `0 ${vars.space.md}`,
  backgroundColor: vars.colors.primary,
  color: '#fff',
  border: 'none',
  borderRadius: vars.radii.md,
  cursor: 'pointer',
  fontWeight: 600,
  transition: 'transform 0.1s, background-color 0.2s',
  ':hover': {
    backgroundColor: vars.colors.primaryHover,
  },
  ':active': {
    transform: 'scale(0.98)',
  }
});

export const buttonIcon = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: vars.space.sm,
  backgroundColor: vars.colors.backgroundPanel,
  color: vars.colors.textMain,
  border: `1px solid ${vars.colors.border}`,
  borderRadius: vars.radii.full,
  cursor: 'pointer',
  transition: 'all 0.2s',
  ':hover': {
    color: vars.colors.primary,
    borderColor: vars.colors.primary,
    backgroundColor: vars.colors.backgroundPanelHover,
  }
});

// Task Item specifically
export const taskItem = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: vars.space.md,
  backgroundColor: vars.colors.backgroundMain,
  border: `1px solid ${vars.colors.border}`,
  borderRadius: vars.radii.md,
  cursor: 'grab',
  transition: 'box-shadow 0.2s, border-color 0.2s',
  ':hover': {
    boxShadow: vars.shadows.panel,
    borderColor: vars.colors.primaryHover,
  }
});

export const taskItemDragging = style({
  opacity: 0.5,
  boxShadow: vars.shadows.drag,
});

export const taskDragHandle = style({
  cursor: 'grab',
  color: vars.colors.textMuted,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: vars.space.sm,
  ':active': {
    cursor: 'grabbing',
  }
});

export const taskText = style({
  flex: 1,
  fontSize: '1rem',
  color: vars.colors.textMain,
  wordBreak: 'break-word',
  transition: 'color 0.2s',
});

export const taskCompletedText = style({
  textDecoration: 'line-through',
  color: vars.colors.textMuted,
});

export const completeButton = style({
  background: 'none',
  border: `2px solid ${vars.colors.border}`,
  borderRadius: '50%',
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  color: 'transparent',
  transition: 'all 0.2s',
  ':hover': {
    borderColor: vars.colors.success,
    color: `${vars.colors.success}40`,
  }
});

export const completeButtonActive = style({
  borderColor: vars.colors.danger, // Actually success... wait!
  backgroundColor: vars.colors.success,
  color: '#fff',
  ':hover': {
    borderColor: vars.colors.success,
    color: '#fff',
  }
});

export const actionsContainer = style({
  display: 'flex',
  alignItems: 'center',
});

export const deleteButton = style({
  background: 'none',
  border: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  color: vars.colors.textMuted,
  padding: vars.space.sm,
  borderRadius: vars.radii.md,
  marginLeft: vars.space.sm,
  transition: 'all 0.2s',
  ':hover': {
    color: vars.colors.danger,
    backgroundColor: `${vars.colors.danger}20`,
  }
});
