import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {styles} from '../styles/homeStyle';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onPress?: () => void;
}

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  onPress,
}: SectionHeaderProps): React.ReactElement => (
  <View style={styles.sectionHeader}>
    <View style={styles.sectionHeaderTextBlock}>
      <Text style={styles.sectionEyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
    {actionLabel && onPress ? (
      <TouchableOpacity activeOpacity={0.88} style={styles.sectionAction} onPress={onPress}>
        <Text style={styles.sectionActionText}>{actionLabel}</Text>
        <Icon
          name="arrowhead-right-outline"
          width={14}
          height={14}
          fill="#4D74D8"
        />
      </TouchableOpacity>
    ) : null}
  </View>
);
