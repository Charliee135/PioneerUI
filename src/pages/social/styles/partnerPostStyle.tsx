import {Dimensions, StyleSheet} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  bgImg: {
    width: 100,
    height: 120,
    borderRadius: 10,
    resizeMode: 'cover',
    marginRight: 5,
  },
  genderIcon: {
    width: 22,
    height: 22,
  },
  textContainer: {
    backgroundColor: 'orange',
    maxWidth: 70,
    borderRadius: 5,
    paddingVertical: 2,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    opacity: 0.6,
  },
  text: {
    color: 'black',
    textAlign: 'center',
    fontSize: 11,
    marginBottom: 1,
  },
  container: {
    backgroundColor: 'white',
    marginBottom: 10,
    marginTop: 10,
    width: width * 0.95,
    borderRadius: 10,
    elevation: 3,
  },
  contentContainer: {
    flexDirection: 'row',
    padding: 10,
  },
  userName: {
    fontWeight: '500',
    color: 'black',
    fontSize: 17,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  genderText: {
    fontSize: 15,
    color: 'black',
    marginLeft: 8,
    fontWeight: '500',
  },
  timeTitleText: {
    fontWeight: 'bold',
    fontSize: 14,
    marginRight: 10,
  },
  timeText: {
    fontSize: 13,
  },
  introText: {
    fontStyle: 'italic',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 8,
    opacity: 0.8,
  },
  filterText: {
    color: 'black',
    marginLeft: 2,
    fontWeight: '400',
  },
});
