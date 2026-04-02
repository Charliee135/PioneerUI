import React from 'react';
import {
  ScrollView,
  Text,
  View,
  type ScrollViewProps,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {settingsShadow} from '../constants/theme';
import {SettingsHeader} from './SettingsHeader';
import {styles} from '../styles/settingsScreenLayoutStyle';

type SettingsScreenLayoutProps = {
  navigation: any;
  title: string;
  subtitle?: string;
  heroTitle?: string;
  heroDescription?: string;
  children: React.ReactNode;
  scrollProps?: ScrollViewProps;
};

export const SettingsScreenLayout = ({
  navigation,
  title,
  subtitle,
  heroTitle,
  heroDescription,
  children,
  scrollProps,
}: SettingsScreenLayoutProps): React.ReactElement => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundAccent} />
      <SettingsHeader
        navigation={navigation}
        title={title}
        subtitle={subtitle}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        {...scrollProps}>
        {heroTitle || heroDescription ? (
          <View style={[styles.heroCard, settingsShadow]}>
            {heroTitle ? <Text style={styles.heroTitle}>{heroTitle}</Text> : null}
            {heroDescription ? (
              <Text style={styles.heroDescription}>{heroDescription}</Text>
            ) : null}
          </View>
        ) : null}

        {children}
      </ScrollView>
    </SafeAreaView>
  );
};
