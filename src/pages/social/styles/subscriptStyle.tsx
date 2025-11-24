import {Dimensions, StyleSheet} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  reSub: {
    borderWidth: 1,
    borderColor: 'orange',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    width: 80,
    borderRadius: 15,
    height: 30,
  },
  cardContainer: {
    flexDirection: 'row',
    width: width,
    padding: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  content: {
    width: '85%',
    marginLeft: 5,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
  },
  time: {
    marginLeft: 10,
    fontSize: 14,
  },
  text: {
    fontSize: 13,
  },
  userName: {
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
  },
});
