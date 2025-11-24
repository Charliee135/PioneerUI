import {StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#ffffff',
    flex: 1,
  },
  header: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 12,
  },
  title: {
    color: 'black',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '500',
  },
  body: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bodyContainer: {
    backgroundColor: '#ffffff',
    width: width * 0.95,
    borderRadius: 10,
    padding: 12,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
  },
  rowLeft: {
    flexDirection: 'row',
  },
  Text: {
    color: 'black',
    fontSize: 18,
    marginLeft: 10,
    fontWeight: '500',
  },
  foot: {
    marginTop: 20,
    alignItems: 'center',
  },
  footText: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '500',
    color: 'black',
  },
  footRow: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
