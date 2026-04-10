import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {Icon, Input} from '@ui-kitten/components';

export const HotelSearchInput = ({cancel}): React.ReactElement => {
  const [value, setValue] = useState('');
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Destination</Text>
        <TouchableOpacity onPress={cancel}>
          <Icon name="close-outline" width={30} height={30} fill="#000" />
        </TouchableOpacity>
      </View>
      <Input
        placeholder="Destination or Hotel name"
        value={value}
        onChangeText={nextValue => setValue(nextValue)}
        accessoryLeft={
          <Icon name="search-outline" width={28} height={28} fill="#000" />
        }
        style={styles.searchInput}
      />
      <View style={styles.section}>
        <Icon name="navigation-2" width={24} height={24} fill="#000" />
        <View>
          <Text style={styles.sectionText}>Current location</Text>
          <Text style={styles.subText}>Use current location</Text>
        </View>
      </View>
      <Text style={styles.sectionHeader}>Recent searches</Text>
      <View style={styles.section}>
        <Icon name="clock" width={24} height={24} fill="#000" />
        <Text style={styles.sectionText}>9/16-9/18, 2 adults, 1 room</Text>
      </View>
      <Text style={styles.sectionHeader}>Popular destinations</Text>
      <View style={styles.section}>
        <Icon name="pin" width={24} height={24} fill="#000" />
        <View>
          <Text style={styles.sectionText}>Tokyo</Text>
          <Text style={styles.subText}>Tokyo,Japan</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    height: 715,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 135,
    color: 'black',
  },
  searchInput: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionText: {
    fontSize: 16,
    marginLeft: 10,
    color: 'black',
    fontWeight: '500',
  },
  subText: {
    fontSize: 14,
    color: '#888',
    marginLeft: 10,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
});
