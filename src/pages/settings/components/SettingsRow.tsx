import React from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  type ViewStyle,
} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {settingsTheme} from '../constants/theme';
import {styles} from '../styles/settingsRowStyle';

type SettingsRowProps = {
  icon: string;
  label: string;
  description?: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
  danger?: boolean;
  isLast?: boolean;
  badge?: string;
  containerStyle?: ViewStyle;
};

export const SettingsRow = ({
  icon,
  label,
  description,
  value,
  onPress,
  showChevron = true,
  danger = false,
  isLast = false,
  badge,
  containerStyle,
}: SettingsRowProps): React.ReactElement => {
  const iconColor = danger
    ? settingsTheme.colors.danger
    : settingsTheme.colors.primary;
  const titleColor = danger
    ? settingsTheme.colors.danger
    : settingsTheme.colors.textPrimary;
  const rowContent = (
    <>
      <View style={styles.leftBlock}>
        <View
          style={[
            styles.iconWrapper,
            danger ? styles.dangerIconWrapper : null,
          ]}>
          <Icon name={icon} width={20} height={20} fill={iconColor} />
        </View>

        <View style={styles.textBlock}>
          <View style={styles.titleRow}>
            <Text style={[styles.label, {color: titleColor}]}>{label}</Text>
            {badge ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ) : null}
          </View>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
      </View>

      <View style={styles.rightBlock}>
        {value ? <Text style={styles.value}>{value}</Text> : null}
        {showChevron ? (
          <Icon
            name="arrow-ios-forward-outline"
            width={18}
            height={18}
            fill={settingsTheme.colors.textMuted}
          />
        ) : null}
      </View>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.row,
          !isLast ? styles.rowBorder : null,
          containerStyle,
        ]}>
        {rowContent}
      </TouchableOpacity>
    );
  }

  return (
    <View
      style={[
        styles.row,
        !isLast ? styles.rowBorder : null,
        containerStyle,
      ]}>
      {rowContent}
    </View>
  );
};
