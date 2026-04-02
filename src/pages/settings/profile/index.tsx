import React from 'react';
import {ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {profileAvatar, profileMenuItems, profileStats} from './constants';
import {ProfileHero} from './components/ProfileHero';
import {ProfileMenuCard} from './components/ProfileMenuCard';
import {LastTrip} from './sections/LastTripSection';
import {styles} from '../styles/profileStyle';

export const Person = ({navigation}): React.ReactElement => {
  // Keep menu data declarative so new profile entries can be added without
  // rewriting layout JSX each time.
  const menuItems = profileMenuItems.map(item => ({
    ...item,
    onPress: item.route ? () => navigation.navigate(item.route) : undefined,
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}>
        <ProfileHero
          avatarSource={profileAvatar}
          name="Ailin Chen"
          email="Charlieeeee2022@163.com"
          stats={profileStats}
        />

        <ProfileMenuCard
          title="Quick access"
          description="Jump to the areas you are most likely to open from your profile."
          items={menuItems}
        />

        <LastTrip navigation={navigation} />
      </ScrollView>
    </SafeAreaView>
  );
};
