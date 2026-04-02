import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  actionCard: {
    alignItems: 'center',
    borderRadius: settingsTheme.radius.lg,
    borderWidth: 1,
    borderColor: settingsTheme.colors.primarySoftBorder,
    backgroundColor: settingsTheme.colors.surface,
    padding: settingsTheme.spacing.xl,
  },
  connectButton: {
    width: '100%',
    minHeight: 56,
    borderRadius: settingsTheme.radius.md,
    backgroundColor: settingsTheme.colors.surfaceSecondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectButtonText: {
    marginLeft: 8,
    color: settingsTheme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  proBadge: {
    marginLeft: settingsTheme.spacing.sm,
    borderRadius: settingsTheme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#FFA726',
  },
  proBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  privacyLink: {
    marginTop: settingsTheme.spacing.md,
    color: settingsTheme.colors.primary,
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
