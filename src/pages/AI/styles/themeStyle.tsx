import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  bgImg: {
    flex: 1,
    width: width,
    height: height,
    resizeMode: 'cover',
  },
  menu: {
    marginTop: height * 0.06,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuLeft: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  createButtonContainer: {
    width: 80,
    height: 35,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    marginRight: 12,
  },
  wordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingBottom: height / 1.1,
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  text: {
    fontWeight: '500',
    fontSize: 15,
    color: '#2c2c2c',
    textAlign: 'center',
  },
  selectedText: {
    color: '#009FFF',
  },
});
