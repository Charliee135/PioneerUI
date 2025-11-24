import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    height: height,
    backgroundColor: 'white',
  },
  bgImg: {
    width: width,
    height: height / 6,
  },
  menu: {
    marginTop: 12,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuRight: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
  topWrapper: {
    alignItems: 'center',
  },
  topContainer: {
    marginTop: height / 8,
    width: width * 0.85,
    height: 100,
    backgroundColor: 'white',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 8,
  },
  topText: {
    alignItems: 'center',
    marginTop: 5,
  },
  text: {
    fontSize: 25,
    color: '#299DE0',
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  topBottom: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  bottomLeft: {
    flexDirection: 'row',
    marginLeft: 10,
    marginBottom: 5,
    alignItems: 'center',
  },
  bottomRight: {
    flexDirection: 'row',
    marginRight: 10,
    marginBottom: 5,
  },
  cardContainer: {
    width: width * 0.8,
    height: height * 0.46,
    borderRadius: 15,
    backgroundColor: 'white',
    elevation: 5,
  },
  swiper: {
    marginTop: 150,
    width: width,
    height: height * 0.6,
  },
  cardContent: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  titleFont: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'black',
  },
  date: {
    marginTop: 22,
    marginLeft: 120,
  },
  dateFont: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
  },
  bodyWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 5,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  bodyContainer: {
    flexDirection: 'row',
    height: height / 25,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  vText: {
    fontSize: 16,
    fontWeight: '400',
    marginLeft: 20,
    color: 'black',
  },
  icon: {
    marginLeft: 8,
  },
  localMessage: {
    flexDirection: 'column',
    marginTop: 10,
  },
  ownContainer: {
    justifyContent: 'center',
    height: height / 20,
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    // flexWrap: 'wrap',
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  infoText: {
    marginLeft: 5,
  },
  footerContainer: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerButton: {
    width: 80,
    height: 40,
    backgroundColor: 'lightblue',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    color: 'black',
  },
  carouselContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataImgContainer: {
    top: 220,
    justifyContent: 'center',
  },
  noDataContent: {
    flexDirection: 'column',
    alignItems: 'center',
    padding: 20,
  },
  noDataText: {
    fontSize: 17,
    color: 'black',
    textAlign: 'center',
  },
  drawer: {
    width: 280,
    height: height,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'black',
  },
  BudgetContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
