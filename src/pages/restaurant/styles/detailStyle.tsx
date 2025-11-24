import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  bgImg: {
    width: width,
    height: height * 0.27,
    overflow: 'hidden',
  },
  bgTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  contentContainer: {
    backgroundColor: 'white',
    padding: 18,
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
    marginTop: -50,
    flex: 1,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  resName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  rating: {
    fontSize: 15,
    fontWeight: '500',
    color: 'black',
    marginRight: 10,
  },
  ratingStars: {
    color: '#FFD700',
    fontSize: 16,
    marginRight: 10,
  },
  avgPrice: {
    fontSize: 14,
    color: 'gray',
  },
  line: {
    width: width * 0.95,
    height: 1,
    backgroundColor: '#e6e6e6',
    alignSelf: 'center',
    marginTop: 13,
    marginBottom: 10,
  },
  openText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'blue',
  },
  openHourText: {
    fontSize: 15,
    fontWeight: '500',
    color: 'black',
    marginLeft: 10,
  },
  descripContainer: {
    flexDirection: 'row',
    marginTop: 5,
  },
  descripText: {
    marginRight: 7,
    color: 'grey',
    fontSize: 13,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  checkText: {
    color: 'black',
    fontSize: 15,
    fontWeight: '500',
  },
  locationText: {
    fontSize: 15,
    fontWeight: '600',
    color: 'black',
  },
  detailLocationText: {
    color: 'grey',
    marginLeft: 3,
    fontSize: 13,
  },
  locationContainer: {
    width: width * 0.73,
  },
  waitingText: {
    fontSize: 16,
    color: 'black',
    fontWeight: 'bold',
    marginLeft: 100,
  },
  waitingDetailText: {
    textAlign: 'center',
    marginLeft: 30,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: 'black',
  },
  comboContainer: {
    width: width * 0.9,
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    padding: 10,
    shadowColor: 'grey',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    flexDirection: 'row',
    marginTop: 15,
    marginBottom: 15,
  },
  comboImg: {
    width: 80,
    height: 60,
    borderRadius: 10,
  },
  foodTitle: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  detailInfoText: {
    fontSize: 13,
    color: 'grey',
    marginRight: 20,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#FF9000',
    borderRadius: 10,
    width: 60,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 150,
  },
  bookingText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  priceText: {
    fontWeight: 'bold',
    color: '#FF9000',
    fontSize: 18,
  },
  recommendContiner: {
    width: width * 0.25,
    alignItems: 'center',
    marginRight: 10,
  },
  recommendImg: {
    width: width * 0.25,
    height: 70,
    borderRadius: 10,
  },
  recommendText: {
    color: 'black',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 5,
  },
  avatarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userName: {
    marginLeft: 10,
    fontSize: 17,
    fontWeight: 'bold',
    color: 'black',
  },
  ratingText: {
    marginLeft: 5,
    color: 'orange',
    fontWeight: '500',
    fontSize: 15,
  },
  imgContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  commentImg: {
    width: width * 0.28,
    height: 70,
    marginRight: 15,
  },
  discoverContainer: {
    width: width * 0.43,
  },
  discoverImg: {
    width: width * 0.43,
    height: 100,
    resizeMode: 'cover',
  },
  discoverName: {
    color: 'black',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 5,
  },
  infoContainer: {
    backgroundColor: 'rgba(255, 255, 250, 0.5)',
    height: 22,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  infoText: {
    fontSize: 11,
    color: 'black',
  },
  wrapper: {
    alignItems: 'flex-end',
    marginRight: 8,
    marginTop: 70,
  },
  discoverWrapper: {
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
});
