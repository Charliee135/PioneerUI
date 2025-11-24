import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  ImageSourcePropType,
} from 'react-native';

const {height} = Dimensions.get('window');

interface PickProps {
  onPress: () => {};
  text: string;
  imageUrl: ImageSourcePropType;
}

export const PickContainer: React.FC<PickProps> = ({
  onPress,
  text,
  imageUrl,
}): React.ReactElement => {
  return (
    <>
      <TouchableOpacity style={styles.wrapper} onPress={onPress}>
        <View style={[styles.container, {width: 120}]}>
          <View style={styles.content}>
            <Text style={styles.otext}>{text}</Text>
            <Image source={imageUrl} style={{width: 20, height: 20}} />
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    height: height / 25,
    borderColor: 'black',
    borderWidth: 2,
    justifyContent: 'center',
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  otext: {
    fontWeight: 'bold',
    fontSize: 14,
  },
});
