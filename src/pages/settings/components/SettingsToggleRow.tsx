import React from 'react';
import {Text, View} from 'react-native';
import {Toggle} from '@ui-kitten/components';
import {styles} from '../styles/settingsToggleRowStyle';

type SettingsToggleRowProps = {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  isLast?: boolean;
};

export const SettingsToggleRow = ({
  label,
  description,
  checked,
  onChange,
  isLast = false,
}: SettingsToggleRowProps): React.ReactElement => {
  return (
    <View style={[styles.row, !isLast ? styles.rowBorder : null]}>
      <View style={styles.textBlock}>
        <Text style={styles.label}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>

      <Toggle
        checked={checked}
        status="primary"
        onChange={isChecked => onChange(isChecked)}
      />
    </View>
  );
};
