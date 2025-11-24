import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../styles/mailboxStyle';
import {Icon} from '@ui-kitten/components';

const Pro = () => {
  return (
    <View style={styles.proContainer}>
      <Text style={styles.proText}>PRO</Text>
    </View>
  );
};

export const Mailboxes = ({navigation}): React.ReactElement => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-ios-back" width={33} height={33} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Linked mailboxes</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Automatically add your reservations</Text>
        <Text style={styles.context}>
          Pioneer can monitor your Gmail account for incoming flight and hotel
          reservations. When we find one, we'll add the reservation to your
          trip, or create a new one to get you started.
        </Text>
        <Text style={styles.context}>
          We won't store any emails other than flight, hotel, car rental, or
          other travel confirmation emails.
        </Text>
      </View>

      <View style={[styles.foot, {alignItems: 'center'}]}>
        <View style={styles.emailContainer}>
          <Icon name="inbox" width={20} height={20} style={styles.icon} />
          <Text style={styles.emailText}>Connect Email</Text>
          <Pro />
        </View>
        <Text style={styles.privacy}>Privacy Policy</Text>
      </View>
    </View>
  );
};
