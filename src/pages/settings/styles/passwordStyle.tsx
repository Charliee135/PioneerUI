import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  formCard: {
    borderRadius: settingsTheme.radius.lg,
    borderWidth: 1,
    borderColor: settingsTheme.colors.border,
    backgroundColor: settingsTheme.colors.surface,
    padding: settingsTheme.spacing.lg,
  },
  input: {
    marginBottom: settingsTheme.spacing.md,
    borderRadius: settingsTheme.radius.sm,
    backgroundColor: '#FDFEFF',
  },
  submitButton: {
    minHeight: 52,
    borderRadius: settingsTheme.radius.md,
    backgroundColor: '#9DBAFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: settingsTheme.spacing.sm,
  },
  submitButtonEnabled: {
    backgroundColor: settingsTheme.colors.primary,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
