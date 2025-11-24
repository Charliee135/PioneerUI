import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../styles/orderPageStyle';
import {Icon} from '@ui-kitten/components';

export const Order_Page = ({navigation}): React.ReactElement => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-ios-back" width={33} height={33} />
        </TouchableOpacity>
        <Text style={styles.headerText}>My orders</Text>
      </View>
    </View>
  );
};
