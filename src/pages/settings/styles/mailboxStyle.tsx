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
    marginTop: 15,
    padding: 20,
  },
  title: {
    color: 'black',
    fontSize: 22,
    fontWeight: '600',
  },
  context: {
    fontSize: 15,
    textAlign: 'justify',
    marginTop: 10,
    color: 'black',
    lineHeight: 22,
  },
  proContainer: {
    width: 30,
    height: 20,
    borderRadius: 6,
    backgroundColor: 'orange',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  proText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
  },
  emailContainer: {
    flexDirection: 'row',
    width: width * 0.8,
    borderWidth: 0.7,
    borderRadius: 10,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emailText: {
    color: 'black',
    fontWeight: '500',
    fontSize: 15,
  },
  icon: {
    marginRight: 10,
  },
  privacy: {
    color: '#3EA1FA',
    textDecorationLine: 'underline',
    marginTop: 10,
  },
  foot: {
    padding: 20,
  },
});
