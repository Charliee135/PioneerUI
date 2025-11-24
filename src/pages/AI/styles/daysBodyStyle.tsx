import {StyleSheet, Dimensions} from 'react-native';

const {height} = Dimensions.get('window');

export const daysBodyStyle = StyleSheet.create({
  bodyWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 5,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 16,
  },
  bodyContainer: {
    flexDirection: 'row',
    height: height / 25,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  vText: {
    fontSize: 16,
    fontWeight: '400',
    marginLeft: 20,
    color: 'black',
  },
  icon: {
    marginLeft: 8,
  },
  localMessage: {
    flexDirection: 'column',
    marginTop: 10,
    marginBottom: 30,
  },
  ownContainer: {
    justifyContent: 'center',
    height: height / 20,
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    // flexWrap: 'wrap',
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  infoText: {
    marginLeft: 5,
  },
});
