import {Icon} from '@ui-kitten/components';
import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {styles} from '../dayRouteStyle';

interface FooterProps {
  navigation: any;
  day: number;
  cardId: string;
  // 是否是最后一天，最后一天会显示额外的 Save 按钮
  isLastDay?: boolean;
}

export const Footer = ({
  navigation,
  day,
  cardId,
  isLastDay = false,
}: FooterProps): React.ReactElement => {
  return (
    <View style={styles.footerContainer}>
      {isLastDay ? (
        // 最后一天：显示 Create 和 Save 两个按钮
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity
            style={styles.footerButton}
            onPress={() =>
              navigation.navigate('detail', {dayNumber: day, cardId})
            }>
            <Text style={styles.buttonText}>Create</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.footerButton, {marginLeft: 15}]}
            onPress={() =>
              navigation.navigate('detail', {dayNumber: day, cardId})
            }>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // 普通天：只显示 Create 按钮
        <TouchableOpacity
          style={styles.footerButton}
          onPress={() =>
            navigation.navigate('detail', {dayNumber: day, cardId})
          }>
          <Text style={styles.buttonText}>Create</Text>
        </TouchableOpacity>
      )}
      <Icon name="refresh" width={30} height={30} fill="black" />
    </View>
  );
};
