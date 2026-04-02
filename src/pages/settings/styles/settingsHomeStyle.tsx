import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  heroCard: {
    borderRadius: settingsTheme.radius.lg,
    borderWidth: 1,
    borderColor: '#ECEAF7',
    backgroundColor: '#FFFDFC',
    padding: settingsTheme.spacing.xl,
    marginBottom: settingsTheme.spacing.lg,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    borderRadius: settingsTheme.radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: settingsTheme.colors.warmSoft,
  },
  heroBadgeText: {
    color: settingsTheme.colors.warmText,
    fontSize: 11,
    fontWeight: '700',
  },
  heroTitle: {
    marginTop: settingsTheme.spacing.sm,
    color: settingsTheme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  heroDescription: {
    marginTop: settingsTheme.spacing.xs,
    color: settingsTheme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  heroTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: settingsTheme.spacing.md,
  },
  heroTag: {
    borderRadius: settingsTheme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#EEF4FF',
  },
  heroTagWarm: {
    backgroundColor: settingsTheme.colors.warmSoft,
  },
  heroTagText: {
    color: settingsTheme.colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  heroTagWarmText: {
    color: settingsTheme.colors.warmText,
  },
  footerActions: {
    marginTop: 4,
    gap: settingsTheme.spacing.sm,
  },
  secondaryButton: {
    minHeight: 56,
    borderRadius: settingsTheme.radius.md,
    borderWidth: 1,
    borderColor: settingsTheme.colors.warmSoftBorder,
    backgroundColor: '#FFF9F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: settingsTheme.colors.warmText,
    fontSize: 15,
    fontWeight: '700',
  },
  primaryButton: {
    minHeight: 56,
    borderRadius: settingsTheme.radius.md,
    backgroundColor: '#6F8FEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
