import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {settingsTheme} from '../constants/theme';
import {styles} from '../styles/settingsHeaderStyle';

type SettingsHeaderProps = {
  navigation: any;
  title: string;
  subtitle?: string;
};

export const SettingsHeader = ({
  navigation,
  title,
  subtitle,
}: SettingsHeaderProps): React.ReactElement => {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => navigation.goBack()}
        style={styles.backButton}>
        <Icon
          name="arrow-ios-back-outline"
          width={24}
          height={24}
          fill={settingsTheme.colors.primary}
        />
      </TouchableOpacity>

      <View style={styles.titleBlock}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <View style={styles.spacer} />
    </View>
  );
};
