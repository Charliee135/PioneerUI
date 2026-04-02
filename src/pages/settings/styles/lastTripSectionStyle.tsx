import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  wrapper: {
    marginBottom: settingsTheme.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: settingsTheme.spacing.sm,
  },
  sectionTitle: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  sectionDescription: {
    marginTop: 6,
    color: settingsTheme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  toggleButton: {
    width: 40,
    height: 40,
    borderRadius: settingsTheme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: settingsTheme.colors.warmSoft,
    borderWidth: 1,
    borderColor: settingsTheme.colors.warmSoftBorder,
  },
  tripCard: {
    marginTop: settingsTheme.spacing.sm,
    borderRadius: settingsTheme.radius.lg,
    overflow: 'hidden',
  },
  tripImage: {
    borderRadius: settingsTheme.radius.lg,
  },
  tripImageCover: {
    minHeight: 200,
    justifyContent: 'flex-end',
  },
  tripOverlay: {
    padding: settingsTheme.spacing.lg,
    backgroundColor: 'rgba(27, 43, 79, 0.28)',
  },
  tripTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  tripMeta: {
    marginTop: 4,
    color: '#DFE8FF',
    fontSize: 13,
  },
  tripFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: settingsTheme.spacing.md,
  },
  tripTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    marginRight: settingsTheme.spacing.sm,
  },
  tripTag: {
    borderRadius: settingsTheme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: 'rgba(255, 245, 234, 0.84)',
  },
  tripTagText: {
    color: settingsTheme.colors.warmText,
    fontSize: 11,
    fontWeight: '600',
  },
  tripPrice: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  moreButton: {
    minHeight: 50,
    marginTop: settingsTheme.spacing.sm,
    borderRadius: settingsTheme.radius.md,
    backgroundColor: '#FFF9F1',
    borderWidth: 1,
    borderColor: settingsTheme.colors.warmSoftBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreButtonText: {
    marginLeft: 8,
    color: settingsTheme.colors.warmText,
    fontSize: 14,
    fontWeight: '700',
  },
});
