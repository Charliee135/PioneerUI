import React from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {settingsShadow, settingsTheme} from '../../constants/theme';
import {styles} from '../../styles/profileHeroStyle';

type ProfileStat = {
  label: string;
  value: string;
};

type ProfileHeroProps = {
  avatarSource: any;
  name: string;
  email: string;
  stats: ProfileStat[];
};

export const ProfileHero = ({
  avatarSource,
  name,
  email,
  stats,
}: ProfileHeroProps): React.ReactElement => {
  return (
    <View style={[styles.card, settingsShadow]}>
      <View style={styles.glowPrimary} />
      <View style={styles.glowWarm} />

      <View style={styles.topRow}>
        <View style={styles.userRow}>
          <Image source={avatarSource} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.email}>{email}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.moreButton}>
          <Icon
            name="more-horizontal-outline"
            width={22}
            height={22}
            fill={settingsTheme.colors.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.journeyBadge}>
        <Text style={styles.journeyBadgeText}>Travel journal</Text>
      </View>

      <Text style={styles.headline}>Your travel hub</Text>
      <Text style={styles.description}>
        Keep your recent trips, saved plans and account controls in one clean
        dashboard.
      </Text>

      <View style={styles.statsRow}>
        {stats.map(stat => (
          <View key={stat.label} style={styles.statItem}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
