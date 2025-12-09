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
    paddingRight: 10,
  },
  locationDescription: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 10,
    marginTop: 10,
    color: '#707275',
    textAlign: 'justify',
    lineHeight: 20,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
    flex: 1,
  },
  locationImgUrl: {
    width: width * 0.28,
    height: height * 0.12,
    marginTop: 8,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 8,
  },
  pinIndexContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 4, // 微调以居中于大头针头部
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinIndexText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
    padding: 10,
  },
  imageWrapper: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: width,
    height: height,
  },
  pagination: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  paginationText: {
    color: 'white',
    fontSize: 16,
  },
  customPinContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  customPinText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
