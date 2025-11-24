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
    height: 50,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  Text: {
    color: 'black',
    fontSize: 17,
    marginLeft: 10,
    fontWeight: '500',
  },
  context: {
    fontSize: 15,
  },
  radioContainer: {
    marginLeft: 8,
    paddingVertical: 10,
  },
  radio: {
    marginTop: 8,
  },
  radioText: {
    fontSize: 15,
  },
  radioWrapper: {
    height: 120,
    justifyContent: 'center',
  },
});
