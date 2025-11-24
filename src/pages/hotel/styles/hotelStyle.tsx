import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#F5F7FA',
  },
  bgImg: {
    width: width,
    height: 100,
    // backgroundColor: '#CEEFFF',
    // backgroundColor: '#98D7FE',
    backgroundColor: '#cccccc',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  title: {
    fontSize: 35,
    // color: '#707275',
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  menu: {
    flex: 1,
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuLeft: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  searchContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  scrollContainer: {
    marginTop: 20,
    alignItems: 'center',
    paddingBottom: 170,
  },
  cardContainer: {
    width: width * 0.9,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    shadowColor: 'grey',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 20,
    flexDirection: 'row',
  },
  hotelImg: {
    width: '38%',
    height: 90,
    borderRadius: 15,
  },
  cardContent: {
    width: '62%',
    flexDirection: 'column',
    marginLeft: 10,
    paddingRight: 5,
  },
  firstContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  hotelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    // marginBottom: 5
  },
  commentsContainer: {
    flexDirection: 'column',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  locationText: {
    fontSize: 14,
    color: '#8F9BB3',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'baseline',
  },
  hotelPeopleCountContainer: {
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
