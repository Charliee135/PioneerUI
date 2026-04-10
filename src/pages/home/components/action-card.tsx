import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {styles} from '../styles/homeStyle';

type ActionTone = 'blue' | 'warm' | 'deep' | 'soft';

interface ActionCardProps {
  title: string;
  subtitle: string;
  icon: string;
  tone: ActionTone;
  onPress: () => void;
}

const toneCardStyles = {
  blue: styles.actionToneBlue,
  warm: styles.actionToneWarm,
  deep: styles.actionToneDeep,
  soft: styles.actionToneSoft,
};

const toneIconWrapStyles = {
  blue: styles.actionIconToneBlue,
  warm: styles.actionIconToneWarm,
  deep: styles.actionIconToneDeep,
  soft: styles.actionIconToneSoft,
};

const toneIconFill = {
  blue: '#2C65D8',
  warm: '#AA6A22',
  deep: '#F5F9FF',
  soft: '#4F74D7',
};

export const ActionCard = ({
  title,
  subtitle,
  icon,
  tone,
  onPress,
}: ActionCardProps): React.ReactElement => (
  <TouchableOpacity
    activeOpacity={0.92}
    style={[styles.actionCard, toneCardStyles[tone]]}
    onPress={onPress}>
    <View style={[styles.actionIconWrap, toneIconWrapStyles[tone]]}>
      <Icon name={icon} width={20} height={20} fill={toneIconFill[tone]} />
    </View>
    <Text style={styles.actionTitle}>{title}</Text>
    <Text style={styles.actionSubtitle}>{subtitle}</Text>
  </TouchableOpacity>
);
