import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Icon} from '@ui-kitten/components';
import {useTranslation} from '../i18n';
import {formatMonthDay} from '../utils/locale';

export const HotelSearch = ({
  onPeopleCount,
  onCalendar,
  onSearch,
  selectedRange,
  totalCount,
}): React.ReactElement => {
  const {language} = useTranslation();

  const formatDate = date => {
    return date ? formatMonthDay(date, language) : '—';
  };
  return (
    <TouchableOpacity onPress={onSearch}>
      <View style={styles.searchBar}>
        <View style={styles.searchInfo}>
          <Text style={styles.location}>吉隆坡</Text>
          <View style={styles.dateGuests}>
            <TouchableOpacity
              style={{flexDirection: 'row', alignItems: 'center'}}
              onPress={onCalendar}>
              <Icon
                name="calendar"
                width={25}
                height={25}
                fill="black"
                style={[styles.icon]}
              />
              <View style={styles.dateContainer}>
                <Text style={styles.dateGuestsText}>
                  {selectedRange ? formatDate(selectedRange.startDate) : '—'}
                </Text>
                <Text style={styles.dateGuestsText}>
                  {selectedRange ? formatDate(selectedRange.endDate) : '—'}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{flexDirection: 'row', alignItems: 'center'}}
              onPress={onPeopleCount}>
              <Icon
                name="people"
                width={25}
                height={25}
                fill="black"
                style={styles.icon}
              />
              <Text style={styles.dateGuestsText}>
                {totalCount ? totalCount : 0}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  searchBar: {
    borderWidth: 2,
    width: '88%',
    height: 50,
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    borderColor: 'black',
    backgroundColor: 'white',
    opacity: 0.7,
  },
  searchInfo: {
    flex: 1,
    marginLeft: 10,
    flexDirection: 'row',
  },
  location: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 80,
    color: 'black',
  },
  dateGuests: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 30,
  },
  icon: {
    marginRight: 4,
  },
  dateContainer: {
    flexDirection: 'column',
    marginRight: 20,
  },
  dateGuestsText: {
    fontSize: 14,
    color: 'black',
    marginRight: 10,
  },
});
