import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {useDispatch, useSelector} from 'react-redux';
import {CustomCalendar} from './CustomCalendar';
import {
  PickerModalLayout,
  PickerTrigger,
  usePickerModal,
} from './pickers/PickerShell';
import {useTranslation} from '../i18n';
import {setSelectedRange} from '../store/components/dateSlice';
import {DateRangeRootState} from '../store/type/dateState';
import {formatMonthDay} from '../utils/locale';

export const DatePicker = (): React.ReactElement => {
  const {language, t} = useTranslation();
  const {showModal, slideAnim, fadeAnim, open, close} = usePickerModal();
  const dispatch = useDispatch();
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );

  const handleSelect = (range: {startDate: Date; endDate: Date}) => {
    dispatch(setSelectedRange(range));
  };

  const formatDate = (date: Date): string => formatMonthDay(date, language);

  const displayValue =
    selectedRange && selectedRange.endDate
      ? `${formatDate(selectedRange.startDate)} - ${formatDate(
          selectedRange.endDate,
        )}`
      : 'Choose dates';

  return (
    <>
      <PickerTrigger
        value={displayValue}
        onPress={open}
        placeholder="选择日期"
        accessory={
          <Icon
            name="calendar-outline"
            width={18}
            height={18}
            fill="#6F87AA"
          />
        }
      />
      <PickerModalLayout
        showModal={showModal}
        slideAnim={slideAnim}
        fadeAnim={fadeAnim}
        title={t('picker.dateRangeTitle')}
        actionLabel={t('picker.confirm')}
        onAction={close}
        onClose={close}>
        <View style={styles.calendarContainer}>
          <CustomCalendar onSelect={handleSelect} />
        </View>
      </PickerModalLayout>
    </>
  );
};

const styles = StyleSheet.create({
  calendarContainer: {
    flex: 1,
    marginTop: 2,
  },
});
