import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {SettingsInfoCard} from '../components/SettingsInfoCard';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {settingsTheme} from '../constants/theme';
import {styles} from '../styles/mailboxStyle';

export const Mailboxes = ({navigation}): React.ReactElement => {
  return (
    <SettingsScreenLayout
      navigation={navigation}
      title="Linked mailboxes"
      subtitle="Reservation sync and email connection"
      heroTitle="Bring trip details in automatically"
      heroDescription="Connect your mailbox to help Pioneer detect travel confirmations and keep your trips more complete with less manual work.">
      <SettingsInfoCard
        eyebrow="Sync"
        title="Automatically add reservations"
        description="Pioneer can monitor incoming flight, hotel and other travel confirmation emails. When a reservation is detected, it can be added to an existing trip or used to start a new one."
      />

      <SettingsInfoCard
        eyebrow="Privacy"
        title="Travel-only processing"
        description="Only travel-related confirmation emails should be used for this experience. Everything else can remain outside of the sync flow."
      />

      <View style={styles.actionCard}>
        <TouchableOpacity style={styles.connectButton}>
          <Icon
            name="email-outline"
            width={20}
            height={20}
            fill={settingsTheme.colors.primary}
          />
          <Text style={styles.connectButtonText}>Connect Email</Text>
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>PRO</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.privacyLink}>Privacy Policy</Text>
      </View>
    </SettingsScreenLayout>
  );
};
