import React from 'react';
import {Text, View} from 'react-native';
import {settingsShadow} from '../constants/theme';
import {styles} from '../styles/settingsSectionStyle';

type SettingsSectionProps = {
  title?: string;
  description?: string;
  children: React.ReactNode;
};

export const SettingsSection = ({
  title,
  description,
  children,
}: SettingsSectionProps): React.ReactElement => {
  return (
    <View style={styles.wrapper}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {description ? <Text style={styles.description}>{description}</Text> : null}
      <View style={[styles.card, settingsShadow]}>{children}</View>
    </View>
  );
};
