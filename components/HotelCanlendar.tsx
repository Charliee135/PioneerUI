import {
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import {Calendar} from './Calendar';
import {Icon} from '@ui-kitten/components';

const {width, height} = Dimensions.get('window');

export const HotelCanlendar = ({cancel, onConfirm}): React.ReactElement => {
  const [localRange, setLocalRange] = useState(null);

  const handleSelect = range => {
    setLocalRange(range);
  };

  const handleConfirm = () => {
    onConfirm(localRange);
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={cancel} style={styles.header}>
        <Icon name="close-outline" width={33} height={33} />
      </TouchableOpacity>
      <Calendar onSelect={handleSelect} />
      <View style={{alignItems: 'center', marginBottom: 20}}>
        <TouchableOpacity style={styles.sureContainer} onPress={handleConfirm}>
          <Text style={{color: 'white', fontSize: 18, fontWeight: 'bold'}}>
            Confirm
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 715,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sureContainer: {
    width: width * 0.9,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#007AFF',
  },
});
