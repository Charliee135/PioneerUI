import {StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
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
  headerText: {
    color: 'black',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '500',
  },
  body: {
    marginTop: 20,
  },
  bodyWrapper: {
    alignItems: 'center',
  },
  input: {
    width: width * 0.9,
    height: 60,
    borderRadius: 10,
  },
  textWrapper: {
    paddingLeft: 12,
    paddingRight: 12,
  },
  info: {
    textAlign: 'justify',
    color: 'grey',
    lineHeight: 22,
  },
  button: {
    width: width * 0.6,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginTop: 50,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
