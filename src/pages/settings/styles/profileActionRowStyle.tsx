import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  row: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: settingsTheme.spacing.md,
    paddingVertical: settingsTheme.spacing.md,
  },
  border: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: settingsTheme.colors.divider,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: settingsTheme.spacing.md,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: settingsTheme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: settingsTheme.colors.warmSoft,
    borderWidth: 1,
    borderColor: settingsTheme.colors.warmSoftBorder,
  },
  textContent: {
    flex: 1,
    marginLeft: settingsTheme.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    marginTop: 4,
    color: settingsTheme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  badge: {
    marginLeft: settingsTheme.spacing.xs,
    borderRadius: settingsTheme.radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#EEF3FF',
  },
  badgeText: {
    color: settingsTheme.colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
});
