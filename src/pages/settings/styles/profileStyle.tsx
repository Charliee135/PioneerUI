import { StyleSheet} from 'react-native';
import {settingsTheme} from '../constants/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F8FF',
    // backgroundColor:'white'
  },
  contentContainer: {
    paddingHorizontal: settingsTheme.spacing.lg,
    paddingTop: settingsTheme.spacing.md,
    paddingBottom: 120,
  },
});
