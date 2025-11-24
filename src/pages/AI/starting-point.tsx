import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {styles} from './styles/startingPointStyle';
import {Divider, Icon, Input} from '@ui-kitten/components';

const hotelIcon = require('../../../assets/Icon/tabbar/School.png');

export const StartingPoint = ({navigation}): React.ReactElement => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="close-outline"
            width={33}
            height={33}
            style={{marginLeft: 12}}
          />
        </TouchableOpacity>
        <Text style={styles.confirm}>Confirm</Text>
      </View>
      <Text style={styles.title}>Add a hotel or accommodation</Text>
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        <TouchableOpacity
          style={styles.bookingContainer}
          onPress={() => navigation.navigate('hotel')}>
          <Image
            source={hotelIcon}
            style={{width: 30, height: 30, marginLeft: 10}}
          />
          <Text style={[styles.bookText, {marginRight: 110}]}>
            Booking a hotel
          </Text>
        </TouchableOpacity>
        <View style={styles.line} />
        <Text style={[{marginBottom: 12}, styles.infoText]}>
          Search for a hotel name to get your starting location
        </Text>
        <Input
          //   placeholder="Searching..."
          accessoryLeft={
            <Icon name="search-outline" width={28} height={28} fill="#000" />
          }
          style={styles.input}
        />
        <View style={styles.line} />
        <Text style={styles.infoText}>
          Import your booked hotels to get your starting location
        </Text>
        <View style={styles.bookingContainer}>
          <Icon
            name="cloud-upload-outline"
            width={30}
            height={30}
            style={{marginLeft: 10}}
          />
          <Text style={[styles.bookText, {marginRight: 127}]}>
            Import hotel
          </Text>
        </View>
      </View>
    </View>
  );
};
