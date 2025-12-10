import {Icon} from '@ui-kitten/components';
import React from 'react';
import {ScrollView, TouchableOpacity, View, Text} from 'react-native';
import {styles} from '../styles/routeStyle';

export const ScrollCard = ({
  scrollViewRef,
  selectedDay,
  handleDayPress,
  showWeatherBanner,
  MOCK_TRIPS,
}) => {
  return (
    <ScrollView
      ref={scrollViewRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.drawerContent}>
      {MOCK_TRIPS.map(trip => {
        const isSelected = trip.day === selectedDay;
        return (
          <TouchableOpacity
            key={trip.day}
            onPress={() => handleDayPress(trip.day)}
            style={[
              styles.dayCard,
              isSelected && styles.selectedDayCard,
              {borderColor: isSelected ? trip.color : 'transparent'},
            ]}>
            <View
              style={[
                styles.dayBadge,
                {backgroundColor: isSelected ? trip.color : '#f0f0f0'},
              ]}>
              <Text
                style={[
                  styles.dayBadgeText,
                  {color: isSelected ? '#fff' : '#666'},
                ]}>
                Day {trip.day}
              </Text>
              {/* 天气显示与交互 */}
              <TouchableOpacity
                style={styles.weatherBadgeBtn}
                onPress={() => showWeatherBanner(trip.weather)}>
                <Icon
                  name={trip.weather?.icon || 'sun-outline'}
                  width={16}
                  height={16}
                  fill={trip.color}
                  style={{marginRight: 2}}
                />
                <Icon
                  name="arrow-ios-forward"
                  width={12}
                  height={12}
                  fill={trip.color}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.dayInfo}>
              <Text style={styles.dayDate}>{trip.date}</Text>
              <Text
                style={[
                  styles.dayTitle,
                  {color: isSelected ? '#000' : '#999'},
                ]}>
                {trip.title}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};
