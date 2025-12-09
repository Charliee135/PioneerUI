import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  agendaWrapper: {
    flex: 1,
    marginTop: height * 0.21,
  },
  bgImg: {
    width: width,
    height: height * 0.2,
    // backgroundColor: '#b8dff4',
    // backgroundColor: '#DBDDE0',
    // backgroundColor: '#e6e6e6',
    backgroundColor: '#b8dff4',
    position: 'absolute',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    // marginTop: height * 0.21,
  },
  bgTitle: {
    fontSize: 35,
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  menu: {
    flex: 1,
    marginTop: height * 0.06,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuLeft: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  divider: {
    height: 30,
    backgroundColor: '#F0F2F5',
    marginTop: 10,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'black',
  },
  drawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.35,
    backgroundColor: 'white',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
});
