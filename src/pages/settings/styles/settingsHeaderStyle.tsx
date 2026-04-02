import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: settingsTheme.spacing.lg,
    paddingTop: settingsTheme.spacing.sm,
    paddingBottom: settingsTheme.spacing.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: settingsTheme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: settingsTheme.colors.surface,
    borderWidth: 1,
    borderColor: settingsTheme.colors.primarySoftBorder,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: settingsTheme.spacing.sm,
  },
  title: {
    color: settingsTheme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 4,
    color: settingsTheme.colors.textSecondary,
    fontSize: 12,
    textAlign: 'center',
  },
  spacer: {
    width: 44,
  },
});
