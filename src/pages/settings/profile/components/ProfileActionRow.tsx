import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {settingsTheme} from '../../constants/theme';
import {styles} from '../../styles/profileActionRowStyle';

type ProfileActionRowProps = {
  icon: string;
  title: string;
  description: string;
  badge?: string;
  onPress?: () => void;
  isLast?: boolean;
};

export const ProfileActionRow = ({
  icon,
  title,
  description,
  badge,
  onPress,
  isLast = false,
}: ProfileActionRowProps): React.ReactElement => {
  const content = (
    <>
      <View style={styles.left}>
        <View style={styles.iconWrapper}>
          <Icon
            name={icon}
            width={20}
            height={20}
            fill={settingsTheme.colors.primary}
          />
        </View>
        <View style={styles.textContent}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{title}</Text>
            {badge ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>

      <Icon
        name="arrow-ios-forward-outline"
        width={18}
        height={18}
        fill={settingsTheme.colors.textMuted}
      />
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[styles.row, !isLast ? styles.border : null]}>
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={[styles.row, !isLast ? styles.border : null]}>{content}</View>;
};
