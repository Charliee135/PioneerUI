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
  leftBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: settingsTheme.spacing.md,
  },
  iconWrapper: {
    width: 42,
    height: 42,
    borderRadius: settingsTheme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: settingsTheme.colors.primarySoft,
  },
  dangerIconWrapper: {
    backgroundColor: settingsTheme.colors.dangerSoft,
  },
  textBlock: {
    flex: 1,
    marginLeft: settingsTheme.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    marginTop: 4,
    color: settingsTheme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  rightBlock: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    marginRight: 6,
    color: settingsTheme.colors.textSecondary,
    fontSize: 13,
  },
  badge: {
    marginLeft: settingsTheme.spacing.xs,
    borderRadius: settingsTheme.radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: settingsTheme.colors.primarySoft,
  },
  badgeText: {
    color: settingsTheme.colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
});
