import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {SettingsRow} from '../components/SettingsRow';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {SettingsSection} from '../components/SettingsSection';
import {styles} from '../styles/settingsHomeStyle';
import {useTranslation} from '../../../i18n';

export const Settings = ({navigation}): React.ReactElement => {
  const {t} = useTranslation();

  const mainSettings = [
    {
      icon: 'person-outline',
      label: t('settings.home.items.account.label'),
      description: t('settings.home.items.account.description'),
      route: 'Account',
    },
    {
      icon: 'options-2-outline',
      label: t('settings.home.items.preferences.label'),
      description: t('settings.home.items.preferences.description'),
      route: 'Preferences',
    },
    {
      icon: 'bell-outline',
      label: t('settings.home.items.notifications.label'),
      description: t('settings.home.items.notifications.description'),
      route: 'Notifications',
    },
    {
      icon: 'email-outline',
      label: t('settings.home.items.mailboxes.label'),
      description: t('settings.home.items.mailboxes.description'),
      route: 'Mailboxes',
    },
  ];

  const supportSettings = [
    {
      icon: 'question-mark-circle-outline',
      label: t('settings.home.items.helpCenter.label'),
      description: t('settings.home.items.helpCenter.description'),
      value: t('settings.home.items.helpCenter.value'),
    },
    {
      icon: 'info-outline',
      label: t('settings.home.items.about.label'),
      description: t('settings.home.items.about.description'),
      value: t('settings.home.items.about.value'),
    },
  ];

  return (
    <SettingsScreenLayout
      navigation={navigation}
      title={t('settings.home.title')}
      subtitle={t('settings.home.subtitle')}>
      <View style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>{t('settings.home.heroBadgeText')}</Text>
        </View>
        <Text style={styles.heroTitle}>{t('settings.home.heroTitle')}</Text>
        <Text style={styles.heroDescription}>
          {t('settings.home.heroDescription')}
        </Text>

        <View style={styles.heroTags}>
          <View style={[styles.heroTag, styles.heroTagWarm]}>
            <Text style={[styles.heroTagText, styles.heroTagWarmText]}>
              {t('settings.home.heroTags.personal')}
            </Text>
          </View>
          <View style={styles.heroTag}>
            <Text style={styles.heroTagText}>{t('settings.home.heroTags.lightBlue')}</Text>
          </View>
          <View style={styles.heroTag}>
            <Text style={styles.heroTagText}>{t('settings.home.heroTags.gentle')}</Text>
          </View>
        </View>
      </View>

      <SettingsSection
        title={t('settings.home.personalSetupTitle')}
        description={t('settings.home.personalSetupDescription')}>
        {mainSettings.map((item, index) => (
          <SettingsRow
            key={item.route}
            icon={item.icon}
            label={item.label}
            description={item.description}
            isLast={index === mainSettings.length - 1}
            onPress={() => navigation.navigate(item.route)}
          />
        ))}
      </SettingsSection>

      <SettingsSection
        title={t('settings.home.supportTitle')}
        description={t('settings.home.supportDescription')}>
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
          <Text style={styles.secondaryButtonText}>
            {t('settings.home.footer.switchAccount')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>{t('settings.home.footer.logout')}</Text>
        </TouchableOpacity>
      </View>
    </SettingsScreenLayout>
  );
};
