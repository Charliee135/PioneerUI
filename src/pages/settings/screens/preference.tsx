import React from 'react';
import {Text, View} from 'react-native';
import {Radio, RadioGroup} from '@ui-kitten/components';
import {SettingsRow} from '../components/SettingsRow';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {SettingsSection} from '../components/SettingsSection';
import {styles} from '../styles/preferenceStyle';

const formatOptions = {
  date: ['Month / Day (e.g. 3/21)', 'Day / Month (e.g. 21/3)'],
  distance: ['Miles (e.g. 50 mi)', 'Kilometers (e.g. 80 km)'],
  time: ['12-hour (e.g. 2:00 PM)', '24-hour (e.g. 14:00)'],
};

const RadioGroupBlock = ({
  title,
  subtitle,
  options,
  selectedIndex,
  onChange,
}: {
  title: string;
  subtitle: string;
  options: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}) => {
  return (
    <View style={styles.radioBlock}>
      <Text style={styles.radioTitle}>{title}</Text>
      <Text style={styles.radioSubtitle}>{subtitle}</Text>
      <RadioGroup
        selectedIndex={selectedIndex}
        onChange={index => onChange(index)}>
        {options.map((option, index) => (
          <Radio key={option} status="primary" style={index > 0 ? styles.radio : null}>
            {option}
          </Radio>
        ))}
      </RadioGroup>
    </View>
  );
};

export const User_Preference = ({navigation}): React.ReactElement => {
  // Each preference group keeps its own state so selections never bleed together.
  const [dateFormatIndex, setDateFormatIndex] = React.useState(0);
  const [distanceFormatIndex, setDistanceFormatIndex] = React.useState(1);
  const [timeFormatIndex, setTimeFormatIndex] = React.useState(0);

  return (
    <SettingsScreenLayout
      navigation={navigation}
      title="User preferences"
      subtitle="Regional and reading preferences"
      heroTitle="A simpler personal setup"
      heroDescription="Visual density, language and formatting controls are grouped into smaller cards so they are easier to scan and maintain.">
      <SettingsSection
        title="Display"
        description="Quick controls for the way content appears across the app.">
        <SettingsRow
          icon="globe-2-outline"
          label="Language"
          value="English"
          description="App interface language currently used across your account."
          showChevron={false}
        />
        <SettingsRow
          icon="text-outline"
          label="Font size"
          value="Default"
          description="Balanced sizing tuned for readability and compact screens."
          showChevron={false}
          isLast
        />
      </SettingsSection>

      <SettingsSection
        title="Formats"
        description="Independent selectors make each preference explicit and easier to extend later.">
        <RadioGroupBlock
          title="Date format"
          subtitle="Choose the default date display used in itinerary and booking views."
          options={formatOptions.date}
          selectedIndex={dateFormatIndex}
          onChange={setDateFormatIndex}
        />
        <View style={styles.divider} />
        <RadioGroupBlock
          title="Distance format"
          subtitle="Used when route distances and navigation estimates are shown."
          options={formatOptions.distance}
          selectedIndex={distanceFormatIndex}
          onChange={setDistanceFormatIndex}
        />
        <View style={styles.divider} />
        <RadioGroupBlock
          title="Time format"
          subtitle="Applies to event times, trip schedules and reminders."
          options={formatOptions.time}
          selectedIndex={timeFormatIndex}
          onChange={setTimeFormatIndex}
        />
      </SettingsSection>
    </SettingsScreenLayout>
  );
};
