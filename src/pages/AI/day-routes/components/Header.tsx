import React from 'react';
import {View, Text} from 'react-native';
import {styles} from '../dayRouteStyle';

export const Header = React.memo(({day, date}: {day: number; date: string}) => (
  <View style={styles.header}>
    <View>
      <Text style={styles.titleFont}>Day {day}</Text>
    </View>
    <View style={styles.date}>
      <Text style={styles.dateFont}>{date}</Text>
    </View>
  </View>
));
