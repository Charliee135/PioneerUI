import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  wrapper: {
    marginBottom: settingsTheme.spacing.lg,
  },
  title: {
    marginBottom: 6,
    marginLeft: 4,
    color: settingsTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    marginBottom: settingsTheme.spacing.sm,
    marginLeft: 4,
    color: settingsTheme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  card: {
    overflow: 'hidden',
    borderRadius: settingsTheme.radius.lg,
    backgroundColor: settingsTheme.colors.surface,
    borderWidth: 1,
    borderColor: settingsTheme.colors.border,
  },
});
