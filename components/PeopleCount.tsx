// PeopleCount.tsx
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
import {Modal} from '@ui-kitten/components';
import {useDispatch, useSelector} from 'react-redux';
import {PeopleRootState} from '../src/store/type/peopleCountState';
import {
  setChildrenCount,
  setAdultCount,
  setElderlyCount,
  setEnergyCount,
} from '../src/store/components/peopleCountSlice';

const fillAdult = require('../assets/Icon/个人.png');
const children = require('../assets/Icon/bz-children-36-o.png');
const student = require('../assets/Icon/bz-graduate-36-o.png');
const old = require('../assets/Icon/bz-aged-36-o.png');
const adult = require('../assets/Icon/bz-naturalperson-36-o.png');

const {height} = Dimensions.get('window');

export const PeopleCount = (): React.ReactElement => {
  const [visible, setVisible] = useState(false);
  const dispatch = useDispatch();
  const childrenCount = useSelector(
    (state: PeopleRootState) => state.people.childrenCount,
  );
  const adultCount = useSelector(
    (state: PeopleRootState) => state.people.adultCount,
  );
  const elderlyCount = useSelector(
    (state: PeopleRootState) => state.people.elderlyCount,
  );
  const energyCount = useSelector(
    (state: PeopleRootState) => state.people.energyCount,
  );
  const totalCount = useSelector(
    (state: PeopleRootState) => state.people.totalCount,
  );

  const handleCountModalVisible = () => {
    setVisible(true);
  };

  const handleTimeModalUnVisible = () => {
    setVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        style={styles.wrapper}
        onPress={handleCountModalVisible}>
        <View style={[styles.container, {width: 120}]}>
          <View style={styles.content}>
            <Text style={styles.otext}>
              {totalCount > 0 ? totalCount : '—'}
            </Text>
            <Image source={fillAdult} style={{width: 20, height: 20}} />
          </View>
        </View>
      </TouchableOpacity>
      <Modal
        visible={visible}
        backdropStyle={styles.backdrop}
        shouldUseContainer={false}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.title}>People number</Text>
            <Text onPress={handleTimeModalUnVisible} style={styles.sureText}>
              Confirm
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <View style={styles.leftContainer}>
              <Image source={children} style={styles.icon} />
              <Text style={styles.itext}>Children</Text>
            </View>
            <Count
              number={childrenCount}
              setNumber={value => dispatch(setChildrenCount(value))}
            />
          </View>
          <View style={styles.rowContainer}>
            <View style={styles.leftContainer}>
              <Image source={adult} style={styles.icon} />
              <Text style={styles.itext}>Adult</Text>
            </View>
            <Count
              number={adultCount}
              setNumber={value => dispatch(setAdultCount(value))}
            />
          </View>
          <View style={styles.rowContainer}>
            <View style={styles.leftContainer}>
              <Image source={old} style={styles.icon} />
              <Text style={styles.itext}>Elderly</Text>
            </View>
            <Count
              number={elderlyCount}
              setNumber={value => dispatch(setElderlyCount(value))}
            />
          </View>
          <View style={styles.studentContainer}>
            <View style={styles.studentRowContainer}>
              <View style={styles.studentLeftContainer}>
                <Image source={student} style={styles.icon} />
                <Text style={styles.itext}>Activity-packed</Text>
              </View>
              <Count
                number={energyCount}
                setNumber={value => dispatch(setEnergyCount(value))}
              />
            </View>
            <View style={styles.alert}>
              <Text>* This option will generate a more compact itinerary</Text>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    minHeight: height / 25,
    borderColor: 'black',
    borderWidth: 2,
    justifyContent: 'center',
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  otext: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  modalContainer: {
    display: 'flex',
    flexDirection: 'column',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
  },
  sureText: {
    fontSize: 15,
    color: 'black',
    fontWeight: '500',
    marginRight: 10,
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
});
