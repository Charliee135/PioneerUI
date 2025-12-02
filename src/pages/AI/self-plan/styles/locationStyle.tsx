import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  locationContainer: {
    flexDirection: 'row',
    marginTop: 10,
    width: width * 0.95,
    height: height * 0.14,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  locationContent: {
    flex: 1,
    width: width * 0.7,
  },
  locationDescription: {
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 10,
    marginTop: 10,
    color: '#707275',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  locationImgUrl: {
    width: width * 0.28,
    height: height * 0.12,
    marginTop: 8,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 8,
  },
});
