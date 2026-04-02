import React, {useState} from 'react';
import {Modal, Text, TouchableOpacity, View} from 'react-native';
import {SettingsRow} from '../components/SettingsRow';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {SettingsSection} from '../components/SettingsSection';
import {SettingsToggleRow} from '../components/SettingsToggleRow';
import {useBooleanToggle} from '../hooks/useBooleanToggle';
import {styles} from '../styles/accountStyle';

const phoneModalCopy = {
  title: 'Change bound phone number?',
  description:
    'The current phone number linked to this account is +86 177****7093. This flow can be connected to your verification service later.',
};

export const Account = ({navigation}): React.ReactElement => {
  const rememberLogin = useBooleanToggle(true);
  const [isPhoneModalVisible, setIsPhoneModalVisible] = useState(false);

  return (
    <>
      <SettingsScreenLayout
        navigation={navigation}
        title="Account"
        subtitle="Security and connected identities"
        heroTitle="Keep your account protected"
        heroDescription="Review your login methods, recovery details and linked services in a more structured account center.">
        <SettingsSection
          title="Login & security"
          description="The most important identity and recovery settings live here.">
          <SettingsRow
            icon="phone-outline"
            label="Phone"
            value="+86 177****7093"
            description="Used for sign in verification and account recovery."
            onPress={() => setIsPhoneModalVisible(true)}
          />
          <SettingsRow
            icon="lock-outline"
            label="Password"
            value="Configured"
            description="Update the password used to protect your Pioneer account."
            onPress={() => navigation.navigate('Password')}
          />
          <SettingsRow
            icon="shield-outline"
            label="Identity verification"
            value="Not linked"
            description="Add verification later for higher account protection."
            showChevron={false}
            isLast
          />
        </SettingsSection>

        <SettingsSection
          title="Connected services"
          description="A clean view of contact channels and third-party connections.">
          <SettingsRow
            icon="email-outline"
            label="Email"
            value="Charlieeeee2022@163.com"
            description="Primary email for receipts and account updates."
            showChevron={false}
          />
          <SettingsRow
            icon="message-circle-outline"
            label="WeChat"
            value="TiAmo"
            description="Connected social account for future sync options."
            showChevron={false}
          />
          <SettingsRow
            icon="smartphone-outline"
            label="Apple"
            value="Charliee"
            description="Apple sign in connection currently available on this device."
            showChevron={false}
            isLast
          />
        </SettingsSection>

        <SettingsSection title="Session preference">
          <SettingsToggleRow
            label="Remember login information"
            description="Keep login details on this device for a faster next sign in."
            checked={rememberLogin.value}
            onChange={rememberLogin.setValue}
            isLast
          />
        </SettingsSection>

        <SettingsSection title="Danger zone">
          <SettingsRow
            icon="trash-2-outline"
            label="Delete account"
            description="This action is destructive and should require confirmation later."
            danger
            isLast
            showChevron={false}
          />
        </SettingsSection>
      </SettingsScreenLayout>

      <Modal
        animationType="fade"
        transparent
        visible={isPhoneModalVisible}
        onRequestClose={() => setIsPhoneModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{phoneModalCopy.title}</Text>
            <Text style={styles.modalDescription}>
              {phoneModalCopy.description}
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setIsPhoneModalVisible(false)}
                style={[styles.modalButton, styles.modalSecondaryButton]}>
                <Text style={styles.modalSecondaryText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.modalButton, styles.modalPrimaryButton]}>
                <Text style={styles.modalPrimaryText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};
