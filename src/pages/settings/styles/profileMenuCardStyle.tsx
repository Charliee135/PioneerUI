import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  wrapper: {
    marginBottom: settingsTheme.spacing.lg,
  },
  title: {
    marginLeft: 4,
    color: settingsTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    marginTop: 6,
    marginLeft: 4,
    marginBottom: settingsTheme.spacing.sm,
    color: settingsTheme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  card: {
    overflow: 'hidden',
    borderRadius: settingsTheme.radius.lg,
    backgroundColor: '#FFFDFC',
    borderWidth: 1,
    borderColor: '#EDF1F8',
  },
});
