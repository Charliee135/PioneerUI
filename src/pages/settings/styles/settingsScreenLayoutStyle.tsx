import {StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: settingsTheme.colors.background,
  },
  backgroundAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    backgroundColor: settingsTheme.colors.primarySoft,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  contentContainer: {
    paddingHorizontal: settingsTheme.spacing.lg,
    paddingBottom: 36,
  },
  heroCard: {
    backgroundColor: settingsTheme.colors.primary,
    borderRadius: settingsTheme.radius.lg,
    padding: settingsTheme.spacing.xl,
    marginBottom: settingsTheme.spacing.lg,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  heroDescription: {
    marginTop: settingsTheme.spacing.xs,
    color: '#EAF1FF',
    fontSize: 14,
    lineHeight: 22,
  },
});
