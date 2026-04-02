import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  row: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: settingsTheme.spacing.md,
    paddingVertical: settingsTheme.spacing.md,
    backgroundColor: settingsTheme.colors.surface,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: settingsTheme.colors.divider,
  },
  textBlock: {
    flex: 1,
    paddingRight: settingsTheme.spacing.md,
  },
  label: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    marginTop: 4,
    color: settingsTheme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
});
