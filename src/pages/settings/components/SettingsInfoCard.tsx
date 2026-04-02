import React from 'react';
import {Text, View} from 'react-native';
import {settingsShadow} from '../constants/theme';
import {styles} from '../styles/settingsInfoCardStyle';

type SettingsInfoCardProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export const SettingsInfoCard = ({
  eyebrow,
  title,
  description,
}: SettingsInfoCardProps): React.ReactElement => {
  return (
    <View style={[styles.card, settingsShadow]}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};
