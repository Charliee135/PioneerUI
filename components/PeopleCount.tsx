// PeopleCount.tsx
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  Easing,
} from 'react-native';
import {Count} from './Count';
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
  const [showModal, setShowModal] = useState(false);
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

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

  useEffect(() => {
    if (visible) {
      setShowModal(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true,
          easing: Easing.in(Easing.ease),
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowModal(false);
      });
    }
  }, [visible, slideAnim, fadeAnim]);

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
        <View style={[styles.container, {width: 135}]}>
          <View style={styles.content}>
            <Text style={styles.otext}>
              {totalCount > 0 ? totalCount : '—'}
            </Text>
            <Image source={fillAdult} style={{width: 18, height: 18}} />
          </View>
        </View>
      </TouchableOpacity>
      <Modal
        transparent={true}
        visible={showModal}
        onRequestClose={handleTimeModalUnVisible}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={handleTimeModalUnVisible}>
            <Animated.View style={[styles.backdrop, {opacity: fadeAnim}]} />
          </TouchableWithoutFeedback>
          <Animated.View
            style={[
              styles.modalContainer,
              {
                transform: [{translateY: slideAnim}],
              },
            ]}>
            <SafeAreaView>
              <View style={styles.modalHeader}>
                <Text style={styles.title}>People number</Text>
                <Text
                  onPress={handleTimeModalUnVisible}
                  style={styles.sureText}>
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
                  <Text>
                    * This option will generate a more compact itinerary
                  </Text>
                </View>
              </View>
            </SafeAreaView>
          </Animated.View>
        </View>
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
    borderWidth: 1.7,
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
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    display: 'flex',
    flexDirection: 'column',
    height: height * 0.6,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 30,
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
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
    color: '#007AFF',
  },
  sureText: {
    fontSize: 16,
    color: 'black',
    fontWeight: '600',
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
