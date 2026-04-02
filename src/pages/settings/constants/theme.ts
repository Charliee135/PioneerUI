import {StyleSheet} from 'react-native';

export const settingsTheme = {
  colors: {
    background: '#F4F8FF',
    surface: '#FFFFFF',
    surfaceSecondary: '#EAF2FF',
    primary: '#2F6BFF',
    primarySoft: '#DCE8FF',
    primarySoftBorder: '#BDD0FF',
    warmSoft: '#FFF6EA',
    warmSoftBorder: '#F6DEC1',
    warmAccent: '#F4B266',
    warmText: '#9D6B36',
    textPrimary: '#102A56',
    textSecondary: '#59729C',
    textMuted: '#7F93B2',
    border: '#D9E4F5',
    divider: '#E8EEF9',
    danger: '#E45454',
    dangerSoft: '#FFF0F0',
    success: '#2A9D6F',
  },
  radius: {
    lg: 24,
    md: 18,
    sm: 14,
    xs: 10,
    pill: 999,
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
};

export const settingsShadow = StyleSheet.create({
  card: {
    shadowColor: '#2F6BFF',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
}).card;
