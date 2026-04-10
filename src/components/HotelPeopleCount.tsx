import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import {Count} from './Count';
import {Icon} from '@ui-kitten/components';

const children = require('../../assets/Icon/bz-children-36-o.png');
const student = require('../../assets/Icon/bz-graduate-36-o.png');
const old = require('../../assets/Icon/bz-aged-36-o.png');
const adult = require('../../assets/Icon/bz-naturalperson-36-o.png');
const bed = require('../../assets/Icon/床.png');

const {width, height} = Dimensions.get('window');

export const HotelPeopleCount = ({
  cancel,
  onConfirm,
  initialCounts,
}): React.ReactElement => {
  const [childrenCount, setChildrenCount] = useState(initialCounts.children);
  const [adultCount, setAdultCount] = useState(initialCounts.adult);
  const [elderlyCount, setElderlyCount] = useState(initialCounts.elderly);
  const [studentCount, setStudentCount] = useState(initialCounts.student);
  const [roomCount, setRoomCount] = useState(initialCounts.room);
  const totalCount = childrenCount + adultCount + elderlyCount + studentCount;

  const handleConfirm = () => {
    const newCounts = {
      children: childrenCount,
      adult: adultCount,
      elderly: elderlyCount,
      student: studentCount,
      room: roomCount,
    };
    onConfirm(totalCount, newCounts);
  };

  return (
    <>
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={cancel} style={{marginLeft: 0}}>
            <Icon name="close-outline" width={33} height={33} />
          </TouchableOpacity>
        </View>
        <View style={styles.rowContainer}>
          <View style={styles.leftContainer}>
            <Image source={bed} style={{width: 30, height: 25}} />
            <Text style={styles.itext}>Room</Text>
          </View>
          <Count number={roomCount} setNumber={setRoomCount} />
        </View>
        <View style={styles.rowContainer}>
          <View style={styles.leftContainer}>
            <Image source={children} style={styles.icon} />
            <Text style={styles.itext}>Children</Text>
          </View>
          <Count number={childrenCount} setNumber={setChildrenCount} />
        </View>
        <View style={styles.rowContainer}>
          <View style={styles.leftContainer}>
            <Image source={adult} style={styles.icon} />
            <Text style={styles.itext}>Adult</Text>
          </View>
          <Count number={adultCount} setNumber={setAdultCount} />
        </View>
        <View style={styles.rowContainer}>
          <View style={styles.leftContainer}>
            <Image source={old} style={styles.icon} />
            <Text style={styles.itext}>Elderly</Text>
          </View>
          <Count number={elderlyCount} setNumber={setElderlyCount} />
        </View>
        <View style={styles.studentContainer}>
          <View style={styles.studentRowContainer}>
            <View style={styles.studentLeftContainer}>
              <Image source={student} style={styles.icon} />
              <Text style={styles.itext}>Activity-packed</Text>
            </View>
            <Count number={studentCount} setNumber={setStudentCount} />
          </View>
          <View style={styles.alert}>
            {/* <Text style={{textAlign: 'justify'}}>
              * This option means that your itinerary will be more compact,
              there will be more activities, and the food and accommodation will
              be at a relatively average level. If you are an energetic person,
              such as a college student or a backpacker, then we It is
              recommended that you choose this option
            </Text> */}
            <Text style={{textAlign: 'justify'}}>
              * This option means your itinerary will be more compact
            </Text>
          </View>
        </View>
        <View
          style={{
            alignItems: 'center',
            marginTop: 280,
            justifyContent: 'flex-end',
          }}>
          <TouchableOpacity
            style={styles.sureContainer}
            onPress={handleConfirm}>
            <Text style={{color: 'white', fontSize: 18, fontWeight: 'bold'}}>
              Confirm
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    // flexDirection: 'column'
    height: 715,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 15,
  },
  leftContainer: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 30,
    height: 30,
  },
  itext: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'black',
    paddingLeft: 10,
  },
  backdrop: {
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,
  },
  studentContainer: {
    flexDirection: 'column',
  },
  studentRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 5,
  },
  studentLeftContainer: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alert: {
    paddingHorizontal: 20,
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
