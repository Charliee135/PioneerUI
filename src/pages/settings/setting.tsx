import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from './styles/backUpStyle';
import {Divider, Icon} from '@ui-kitten/components';

export const Settings = ({navigation}): React.ReactElement => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-ios-back" width={33} height={33} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyContainer}>
          <TouchableOpacity
            style={styles.rowContainer}
            onPress={() => navigation.navigate('Account')}>
            <View style={styles.rowLeft}>
              <Icon name="person" width={25} height={25} />
              <Text style={styles.Text}>Account</Text>
            </View>
            <Icon name="arrow-ios-forward" width={22} height={22} />
          </TouchableOpacity>
          <Divider />

          <TouchableOpacity
            style={styles.rowContainer}
            onPress={() => navigation.navigate('Preferences')}>
            <View style={styles.rowLeft}>
              <Icon name="lock" width={25} height={25} />
              <Text style={styles.Text}>User preferences</Text>
            </View>
            <Icon name="arrow-ios-forward" width={22} height={22} />
          </TouchableOpacity>
          <Divider />

          <TouchableOpacity
            style={styles.rowContainer}
            onPress={() => navigation.navigate('Notifications')}>
            <View style={styles.rowLeft}>
              <Icon name="headphones" width={25} height={25} />
              <Text style={styles.Text}>Notifications</Text>
            </View>
            <Icon name="arrow-ios-forward" width={22} height={22} />
          </TouchableOpacity>
          <Divider />

          <TouchableOpacity
            style={styles.rowContainer}
            onPress={() => navigation.navigate('Mailboxes')}>
            <View style={styles.rowLeft}>
              <Icon name="email" width={25} height={25} />
              <Text style={styles.Text}>Linked mailboxes</Text>
            </View>
            <Icon name="arrow-ios-forward" width={22} height={22} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyContainer}>
          <TouchableOpacity style={styles.rowContainer}>
            <View style={styles.rowLeft}>
              <Icon name="question-mark-circle" width={25} height={25} />
              <Text style={styles.Text}>Help</Text>
            </View>
            <Icon name="arrow-ios-forward" width={22} height={22} />
          </TouchableOpacity>
          <Divider />
          <TouchableOpacity style={styles.rowContainer}>
            <View style={styles.rowLeft}>
              <Icon name="alert-circle" width={25} height={25} />
              <Text style={styles.Text}>About Pioneer</Text>
            </View>
            <Icon name="arrow-ios-forward" width={22} height={22} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.foot}>
        <View style={styles.bodyContainer}>
          <TouchableOpacity style={styles.footRow}>
            <Text style={styles.footText}>Switch Accounts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footRow}>
            <Text style={styles.footText}>Log out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
