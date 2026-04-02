import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  card: {
    borderRadius: settingsTheme.radius.lg,
    borderWidth: 1,
    borderColor: settingsTheme.colors.primarySoftBorder,
    backgroundColor: settingsTheme.colors.surface,
    padding: settingsTheme.spacing.xl,
    marginBottom: settingsTheme.spacing.lg,
  },
  eyebrow: {
    color: settingsTheme.colors.primary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  title: {
    marginTop: 8,
    color: settingsTheme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  description: {
    marginTop: settingsTheme.spacing.sm,
    color: settingsTheme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
});
