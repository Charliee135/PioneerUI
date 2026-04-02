import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  radioBlock: {
    paddingHorizontal: settingsTheme.spacing.md,
    paddingVertical: settingsTheme.spacing.lg,
    backgroundColor: settingsTheme.colors.surface,
  },
  radioTitle: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  radioSubtitle: {
    marginTop: 4,
    marginBottom: settingsTheme.spacing.md,
    color: settingsTheme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  radio: {
    marginTop: settingsTheme.spacing.sm,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: settingsTheme.colors.divider,
  },
});
