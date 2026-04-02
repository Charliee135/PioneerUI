import React from 'react';
import {Text, View} from 'react-native';
import {settingsShadow} from '../../constants/theme';
import {ProfileActionRow} from './ProfileActionRow';
import {styles} from '../../styles/profileMenuCardStyle';

type MenuItem = {
  key: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
  onPress?: () => void;
};

type ProfileMenuCardProps = {
  title: string;
  description: string;
  items: MenuItem[];
};

export const ProfileMenuCard = ({
  title,
  description,
  items,
}: ProfileMenuCardProps): React.ReactElement => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={[styles.card, settingsShadow]}>
        {items.map((item, index) => (
          <ProfileActionRow
            key={item.key}
            icon={item.icon}
            title={item.title}
            description={item.description}
            badge={item.badge}
            onPress={item.onPress}
            isLast={index === items.length - 1}
          />
        ))}
      </View>
    </View>
  );
};
