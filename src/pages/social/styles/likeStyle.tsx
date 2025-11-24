import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  img: {
    width: 55,
    height: 55,
    borderRadius: 10,
  },
  likeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    width: width,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 10,
    width: '85%',
  },
  userName: {
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
    marginTop: 3,
  },
  time: {
    marginLeft: 10,
    fontSize: 13,
  },
  chatContainer: {
    flexDirection: 'row',
    backgroundColor: '#F0F2F5',
    // backgroundColor: '#F0F2F2',
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    borderRadius: 10,
  },
  text: {
    marginLeft: 5,
    fontSize: 13,
    textAlign: 'center',
    color: 'black',
  },
});
