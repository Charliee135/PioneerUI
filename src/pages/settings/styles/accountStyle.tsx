import {Dimensions, StyleSheet} from 'react-native';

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
  footText: {
    textAlign: 'center',
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
  },
  footContainer: {
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  cardContainer: {
    width: width * 0.7,
    backgroundColor: 'white',
    paddingVertical: 20,
    borderRadius: 10,
  },
  title: {
    color: 'black',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  cardContext: {
    color: 'black',
    textAlign: 'center',
    marginBottom: 5,
  },
  phone: {
    color: 'black',
    textAlign: 'center',
  },
  buttonWrapper: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    marginTop: 15,
  },
  button: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 30,
  },
  buttonText: {
    color: 'blue',
    fontWeight: '600',
    fontSize: 15,
  },
});
