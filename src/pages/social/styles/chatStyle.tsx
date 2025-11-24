import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    marginBottom: 60,
  },
  chatImg: {
    width: 60,
    height: 60,
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  topText: {
    color: 'black',
    marginTop: 5,
  },
  chatContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    width: width,
    marginBottom: 30,
  },
  chatContent: {
    marginLeft: 10,
    justifyContent: 'space-between',
    width: width * 0.78,
  },
  title: {
    fontSize: 19,
    color: 'black',
    fontWeight: '500',
  },
  time: {
    fontSize: 14,
  },
  content: {
    fontSize: 16,
    marginBottom: 5,
  },
  activityImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: 'cover',
  },
});
