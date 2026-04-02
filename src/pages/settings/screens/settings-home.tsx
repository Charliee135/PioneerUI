import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {SettingsRow} from '../components/SettingsRow';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {SettingsSection} from '../components/SettingsSection';
import {styles} from '../styles/settingsHomeStyle';

const mainSettings = [
  {
    icon: 'person-outline',
    label: 'Account',
    description: 'Manage password, phone number and connected services.',
    route: 'Account',
  },
  {
    icon: 'options-2-outline',
    label: 'User preferences',
    description: 'Language, date, distance and time formats.',
    route: 'Preferences',
  },
  {
    icon: 'bell-outline',
    label: 'Notifications',
    description: 'Fine tune alerts, mentions and recommendation messages.',
    route: 'Notifications',
  },
  {
    icon: 'email-outline',
    label: 'Linked mailboxes',
    description: 'Connect email to sync travel reservations automatically.',
    route: 'Mailboxes',
  },
];

const supportSettings = [
  {
    icon: 'question-mark-circle-outline',
    label: 'Help center',
    description: 'Find answers and get support for common account questions.',
    value: 'Soon',
  },
  {
    icon: 'info-outline',
    label: 'About Pioneer',
    description: 'Version details, privacy terms and product information.',
    value: 'v1.0',
  },
];

export const Settings = ({navigation}): React.ReactElement => {
  return (
    <SettingsScreenLayout
      navigation={navigation}
      title="Settings"
      subtitle="Control your account experience">
      <View style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>Cozy settings</Text>
        </View>
        <Text style={styles.heroTitle}>A softer space for your account</Text>
        <Text style={styles.heroDescription}>
          Keep everything organized, but with a warmer and more personal mood
          inspired by the calm travel feel of your route pages.
        </Text>

        <View style={styles.heroTags}>
          <View style={[styles.heroTag, styles.heroTagWarm]}>
            <Text style={[styles.heroTagText, styles.heroTagWarmText]}>
              Personal
            </Text>
          </View>
          <View style={styles.heroTag}>
            <Text style={styles.heroTagText}>Light blue</Text>
          </View>
          <View style={styles.heroTag}>
            <Text style={styles.heroTagText}>Gentle</Text>
          </View>
        </View>
      </View>

      <SettingsSection
        title="Personal setup"
        description="Core settings for account, preferences and notifications.">
        {mainSettings.map((item, index) => (
          <SettingsRow
            key={item.label}
            icon={item.icon}
            label={item.label}
            description={item.description}
            isLast={index === mainSettings.length - 1}
            onPress={() => navigation.navigate(item.route)}
          />
        ))}
      </SettingsSection>

      <SettingsSection
        title="Support"
        description="Helpful information and product details.">
        {supportSettings.map((item, index) => (
          <SettingsRow
            key={item.label}
            icon={item.icon}
            label={item.label}
            description={item.description}
            value={item.value}
            showChevron={false}
            isLast={index === supportSettings.length - 1}
          />
        ))}
      </SettingsSection>

      <View style={styles.footerActions}>
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Switch account</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </SettingsScreenLayout>
  );
};
