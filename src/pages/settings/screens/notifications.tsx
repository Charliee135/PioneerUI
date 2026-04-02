import React from 'react';
import {SettingsRow} from '../components/SettingsRow';
import {SettingsScreenLayout} from '../components/SettingsScreenLayout';
import {SettingsSection} from '../components/SettingsSection';
import {SettingsToggleRow} from '../components/SettingsToggleRow';
import {useBooleanToggle} from '../hooks/useBooleanToggle';

export const Notifications = ({navigation}): React.ReactElement => {
  const rememberLogin = useBooleanToggle(true);
  const likes = useBooleanToggle(true);
  const attentions = useBooleanToggle(true);
  const comments = useBooleanToggle(true);
  const mentions = useBooleanToggle(true);

  return (
    <SettingsScreenLayout
      navigation={navigation}
      title="Notifications"
      subtitle="Alerts, mentions and message preferences"
      heroTitle="Stay informed, not distracted"
      heroDescription="Grouped toggles and delivery rules keep this page focused on the notifications that matter most.">
      <SettingsSection
        title="General"
        description="Device level reminders and session related updates.">
        <SettingsToggleRow
          label="Remember login information"
          description="Keep sign in related prompts available on this device."
          checked={rememberLogin.value}
          onChange={rememberLogin.setValue}
          isLast
        />
      </SettingsSection>

      <SettingsSection
        title="Social activity"
        description="Control which interactions should interrupt you.">
        <SettingsToggleRow
          label="Likes"
          description="Alerts when someone likes your content."
          checked={likes.value}
          onChange={likes.setValue}
        />
        <SettingsToggleRow
          label="New attentions"
          description="Updates when someone follows or starts paying attention to you."
          checked={attentions.value}
          onChange={attentions.setValue}
        />
        <SettingsToggleRow
          label="Comments"
          description="Notifications for new replies and comment activity."
          checked={comments.value}
          onChange={comments.setValue}
        />
        <SettingsToggleRow
          label="@ Mentions"
          description="Get notified when someone mentions your account directly."
          checked={mentions.value}
          onChange={mentions.setValue}
          isLast
        />
      </SettingsSection>

      <SettingsSection
        title="Delivery rules"
        description="High level categories that can later drive more granular channels.">
        <SettingsRow
          icon="message-square-outline"
          label="Private messages"
          value="All"
          description="Receive notifications for every new direct conversation."
          showChevron={false}
        />
        <SettingsRow
          icon="people-outline"
          label="Followed author updates"
          value="Accepted"
          description="Only updates from creators and authors you have followed."
          showChevron={false}
        />
        <SettingsRow
          icon="star-outline"
          label="Content recommendations"
          value="All"
          description="Suggestions and picks recommended by the Pioneer feed."
          showChevron={false}
          isLast
        />
      </SettingsSection>
    </SettingsScreenLayout>
  );
};
