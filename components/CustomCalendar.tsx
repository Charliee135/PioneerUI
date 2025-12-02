import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {CalendarList, DateData} from 'react-native-calendars';
import {useSelector} from 'react-redux';
import {DateRangeRootState} from '../src/store/type/dateState';

interface CustomCalendarProps {
  onSelect: (range: {startDate: Date; endDate: Date}) => void;
}

export const CustomCalendar = ({
  onSelect,
}: CustomCalendarProps): React.ReactElement => {
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );

  // 将 Redux 中存储的 Date 对象/字符串转换为 'YYYY-MM-DD' 格式
  const formatDateString = (date: Date | string | undefined): string | null => {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    return d.toISOString().split('T')[0];
  };

  const startDateStr = formatDateString(selectedRange?.startDate);
  const endDateStr = formatDateString(selectedRange?.endDate);

  // 计算标记日期
  const markedDates = useMemo(() => {
    const marks: {[key: string]: any} = {};

    if (startDateStr) {
      marks[startDateStr] = {
        startingDay: true,
        color: '#007AFF',
        textColor: 'white',
      };
    }

    if (endDateStr) {
      marks[endDateStr] = {
        endingDay: true,
        color: '#007AFF',
        textColor: 'white',
      };
    }

    // 填充中间日期
    if (startDateStr && endDateStr) {
      let currentDate = new Date(startDateStr);
      const end = new Date(endDateStr);

      // 避免死循环，确保开始日期在结束日期之前
      if (currentDate < end) {
        currentDate.setDate(currentDate.getDate() + 1);
        while (currentDate < end) {
          const dateStr = currentDate.toISOString().split('T')[0];
          marks[dateStr] = {
            color: '#E3F2FD',
            textColor: '#333',
          };
          currentDate.setDate(currentDate.getDate() + 1);
        }
      }
    }

    return marks;
  }, [startDateStr, endDateStr]);

  const handleDayPress = (day: DateData) => {
    const dateStr = day.dateString;
    const dateObj = new Date(day.timestamp);

    // 逻辑：
    // 1. 如果没有开始日期，或者已经有完整范围（开始+结束），则重置为新的开始日期
    // 2. 如果只有开始日期，且点击日期在开始日期之后，则设为结束日期
    // 3. 如果点击日期在开始日期之前，则重置为新的开始日期

    if (!startDateStr || (startDateStr && endDateStr)) {
      onSelect({
        startDate: dateObj,
        endDate: null as any, // 类型兼容处理
      });
    } else {
      const start = new Date(startDateStr);
      if (dateObj > start) {
        onSelect({
          startDate: start,
          endDate: dateObj,
        });
      } else {
        onSelect({
          startDate: dateObj,
          endDate: null as any,
        });
      }
    }
  };

  return (
    <View style={styles.container}>
      <CalendarList
        current={startDateStr || undefined}
        pastScrollRange={0}
        futureScrollRange={12}
        scrollEnabled={true}
        showScrollIndicator={true}
        onDayPress={handleDayPress}
        markingType={'period'}
        markedDates={markedDates}
        theme={{
          selectedDayBackgroundColor: '#007AFF',
          selectedDayTextColor: '#ffffff',
          todayTextColor: '#007AFF',
          arrowColor: '#007AFF',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
