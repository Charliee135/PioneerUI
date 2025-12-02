import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  background: {
    flex: 1,
    width: width,
    height: height / 2,
  },
  bgImgBorder: {
    // position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height / 2,
    overflow: 'hidden',
  },
  plane: {
    position: 'absolute',
    left: (width - 240) / 2,
    bottom: height / 2 - 150,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    // marginTop: 100,
  },
  text: {
    fontSize: 18,
    // marginBottom: 20,
  },
  button: {
    marginBottom: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderColor: '#158FC9',
    borderWidth: 2.5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    color: '#009FFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  iconsContainer: {
    position: 'absolute',
    top: 10,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconsGrid: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 30,
    width: '100%',
  },
  icon: {
    width: 90,
    height: 90,
    marginHorizontal: 45,
  },
  IconText: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itext: {
    marginTop: 10,
  },
  sureButtonContainer: {
    flex: 1,
    width: 200,
    height: 50,
    // borderWidth: 2,
    borderRadius: 20,
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: width / 4,
    backgroundColor: '#b8dff4',
  },
  sureButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: 'white',
  },
});
