import React, {useState, useRef, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  Easing,
  Image,
} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {CustomCalendar} from './CustomCalendar';
import {useSelector, useDispatch} from 'react-redux';
import {setSelectedRange} from '../src/store/components/dateSlice';
import {DateRangeRootState} from '../src/store/type/dateState';

const {height} = Dimensions.get('window');
const calendarImg = require('../assets/Image/ChooseImg/C.png');

export const DatePicker = (): React.ReactElement => {
  const [visible, setVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const dispatch = useDispatch();
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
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

  const handleSelect = (range: {startDate: Date; endDate: Date}) => {
    dispatch(setSelectedRange(range));
  };

  const handleTimeModalVisible = () => {
    setVisible(true);
  };

  const handleTimeModalUnVisible = () => {
    setVisible(false);
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
    });
  };

  return (
    <>
      <TouchableOpacity
        style={styles.wrapper}
        onPress={() => {
          handleTimeModalVisible();
        }}>
        <View style={[styles.container, {width: 135}]}>
          <View style={styles.content}>
            <Text style={styles.otext}>
              {selectedRange && selectedRange.endDate
                ? `${formatDate(selectedRange.startDate)} - ${formatDate(
                    selectedRange.endDate,
                  )}`
                : '—'}
            </Text>
            <Icon name="calendar" width={20} height={20} fill="#8a8a8a" />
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
            <SafeAreaView style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.title}>Select Date Range</Text>
                <Text
                  onPress={handleTimeModalUnVisible}
                  style={styles.sureText}>
                  Confirm
                </Text>
              </View>
              <View style={styles.calendarContainer}>
                <CustomCalendar onSelect={handleSelect} />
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
    fontWeight: '600',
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
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  sureText: {
    fontSize: 16,
    color: 'black',
    marginRight: 10,
    fontWeight: '600',
  },
  calendarContainer: {
    flex: 1,
    marginTop: 10,
  },
});
