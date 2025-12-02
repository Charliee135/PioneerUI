import React from 'react';
import {View, Text, Image} from 'react-native';
import {Card} from '@ui-kitten/components';
import {styles} from '../detailStyle';

export const LocationCard = ({
  imgUrl,
  title,
  location,
  onPress,
  onLongPress,
}): React.ReactElement => {
  return (
    <View style={styles.card}>
      <Card
        style={styles.cardContainer}
        onPress={onPress}
        onLongPress={onLongPress}>
        <View style={styles.cardContent}>
          <Image source={imgUrl} style={styles.showImg} />
          <View style={styles.introduce}>
            <Text style={styles.cardTitle}>{title}</Text>
            <View style={styles.locationContainer}>
              <Text style={styles.locationLabel}>Location: </Text>
              <Text style={styles.locationText} numberOfLines={2}>
                {location}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </View>
  );
};
