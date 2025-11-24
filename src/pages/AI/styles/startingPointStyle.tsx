import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  header: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  confirm: {
    marginRight: 14,
    fontSize: 17,
    color: 'black',
    fontWeight: '600',
  },
  title: {
    fontSize: 21,
    color: 'black',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  bookingContainer: {
    flexDirection: 'row',
    width: width * 0.85,
    height: 40,
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    marginTop: 15,
    marginBottom: 20,
    // borderWidth: 1,
  },
  bookText: {
    fontSize: 16,
    color: 'black',
    fontWeight: '500',
  },
  line: {
    width: width * 0.95,
    height: 1.55,
    backgroundColor: '#e6e6e6',
    borderRadius: 5,
    marginBottom: 28,
  },
  input: {
    width: width * 0.85,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14.5,
  },
});
