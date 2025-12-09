import React from 'react';
import {styles} from '../styles/planStyle';
import {Icon} from '@ui-kitten/components';
import {View, TouchableOpacity, Image, Text} from 'react-native';

export const RecommendCard = ({item, onAdd}): React.ReactElement => {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.recommendContainer}>
        <Image
          source={item.imgUrl}
          resizeMode="cover"
          style={styles.recommendImg}
        />
        <View style={styles.textContainer}>
          <Text style={styles.locationText} numberOfLines={2}>
            {item.location}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => onAdd(item)}>
          <Icon name="plus-square-outline" width={28} height={28} fill="grey" />
        </TouchableOpacity>
      </View>
    </View>
  );
};
