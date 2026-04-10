import React, {forwardRef, useState} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {RangeCalendar, Text} from '@ui-kitten/components';

interface CalendarProps {
  onSelect?: (range: {startDate: Date; endDate: Date}) => void;
}

const screenWidth = Dimensions.get('window').width;

export const Calendar = forwardRef<View, CalendarProps>(
  (props, ref): React.ReactElement => {
    const [range, setRange] = useState<{startDate: Date; endDate: Date} | {}>(
      {},
    );

    const handleSelect = nextRange => {
      setRange(nextRange);
      if (
        props.onSelect &&
        'startDate' in nextRange &&
        'endDate' in nextRange
      ) {
        props.onSelect(nextRange as {startDate: Date; endDate: Date});
      }
    };

    return (
      <View ref={ref} style={styles.container}>
        <RangeCalendar
          style={styles.calendar}
          min={new Date(2024, 1, 1)}
          max={new Date(2035, 12, 30)}
          range={range}
          onSelect={handleSelect}
        />
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  calendar: {
    width: screenWidth,
    borderWidth: 0,
  },
});
