import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {styles} from '../styles/homeStyle';

interface DestinationItem {
  id: string;
  image: ImageSourcePropType;
  title: string;
  description: string;
  meta: string;
}

interface DestinationCardProps {
  item: DestinationItem;
  onPress: () => void;
}

export const DestinationCard = ({
  item,
  onPress,
}: DestinationCardProps): React.ReactElement => (
  <TouchableOpacity activeOpacity={0.92} style={styles.destinationCard} onPress={onPress}>
    <Image source={item.image} style={styles.destinationImage} />
    <View style={styles.destinationBody}>
      <Text style={styles.destinationTitle}>{item.title}</Text>
      <Text style={styles.destinationDescription} numberOfLines={2}>
        {item.description}
      </Text>
      <View style={styles.destinationMetaRow}>
        <Text style={styles.destinationMetaText}>{item.meta}</Text>
      </View>
    </View>
  </TouchableOpacity>
);
