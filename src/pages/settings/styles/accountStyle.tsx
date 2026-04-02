import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 42, 86, 0.35)',
    paddingHorizontal: settingsTheme.spacing.lg,
  },
  modalCard: {
    width: '100%',
    borderRadius: settingsTheme.radius.lg,
    backgroundColor: settingsTheme.colors.surface,
    padding: settingsTheme.spacing.xl,
  },
  modalTitle: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  modalDescription: {
    marginTop: settingsTheme.spacing.sm,
    color: settingsTheme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    marginTop: settingsTheme.spacing.xl,
    gap: settingsTheme.spacing.sm,
  },
  modalButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: settingsTheme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSecondaryButton: {
    backgroundColor: settingsTheme.colors.surfaceSecondary,
  },
  modalPrimaryButton: {
    backgroundColor: settingsTheme.colors.primary,
  },
  modalSecondaryText: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  modalPrimaryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
