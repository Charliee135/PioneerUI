import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {Icon, Modal} from '@ui-kitten/components';
import {Calendar} from './Calendar';
import {useSelector, useDispatch} from 'react-redux';
import {setSelectedRange} from '../src/store/components/dateSlice';
import {DateRangeRootState} from '../src/store/type/dateState';

const {height} = Dimensions.get('window');

export const DatePicker = (): React.ReactElement => {
  const [visible, setVisible] = useState(false);
  const dispatch = useDispatch();
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );
  // const [selectedRange, setSelectedRange] = useState<{
  //   startDate: Date;
  //   endDate: Date;
  // } | null>(null);

  // const handleSelect = (range: {startDate: Date; endDate: Date}) => {
  //   setSelectedRange(range);
  // };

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
        <View style={[styles.container, {width: 120}]}>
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
        visible={visible}
        backdropStyle={styles.backdrop}
        shouldUseContainer={false}>
        <SafeAreaView style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.title}>Rangedate</Text>
            <Text onPress={handleTimeModalUnVisible} style={styles.sureText}>
              Confirm
            </Text>
          </View>
          <Calendar onSelect={handleSelect} />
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
  backdrop: {
    backgroundColor: 'white',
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
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
  },
  sureText: {
    fontSize: 15,
    color: 'black',
    marginRight: 10,
    fontWeight: '500',
  },
});
