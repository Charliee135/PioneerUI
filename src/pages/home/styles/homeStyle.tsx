import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');
const cardWidth = width * 0.35;

export const styles = StyleSheet.create({
  bgImg: {
    width: width,
    height: 180,
  },
  location: {
    fontSize: 18,
    color: 'white',
    marginLeft: 5,
    fontWeight: '400',
  },
  icon: {
    width: 33,
    height: 33,
  },
  topWrapper: {
    alignItems: 'center',
  },
  input: {
    width: width * 0.85,
    marginTop: height / 7.9,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5.5,
  },
  Container: {
    flex: 1,
    backgroundColor: 'white',
    top: 30,
  },
  continueCardContainer: {
    width: width * 0.9,
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    padding: 15,
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    marginBottom: 20,
    flexDirection: 'row',
  },
  img: {
    width: '38%',
    height: 90,
    borderRadius: 15,
  },
  cardTitle: {
    fontSize: 25,
    fontWeight: '500',
    color: 'black',
    fontStyle: 'italic',
  },
  avatarContainer: {
    height: 130,
    width: cardWidth,
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    padding: 12,
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    marginLeft: 15,
    alignItems: 'center',
  },
  flatListContent: {
    paddingRight: 20,
  },
  titleText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
    marginLeft: 10,
  },
  recommendCard: {
    width: 160,
    height: 270,
    marginRight: 10,
    marginLeft: 10,
  },
  recommendCardImg: {
    width: 160,
    height: 270,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 15,
  },
  recommendContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  cityCard: {
    width: 100,
    // height: 100,
    marginRight: 15,
  },
  cityImg: {
    width: 100,
    height: 80,
    borderRadius: 10,
  },
  cityTitle: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: 'bold',
  },
  cityDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  cityCardContainer: {
    flexDirection: 'row',
  },
  leftCard: {
    width: 150,
    height: 230,
    marginRight: 10,
  },
  rightCards: {
    flex: 1,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginLeft: 22,
  },
  advertiseImg: {
    width: width,
    height: 150,
    borderRadius: 10,
  },
  postContainer: {
    width: width * 0.55,
    marginLeft: 10,
    marginRight: 10,
    // backgroundColor: '#F2F2F2',
  },
  postImg: {
    width: width * 0.55,
    height: 160,
    borderRadius: 10,
  },
  postTitle: {
    fontSize: 17,
    color: 'black',
    // fontWeight: '500',
    marginTop: 5,
    fontStyle: 'italic',
  },
  postContent: {
    textAlign: 'justify',
    marginTop: 5,
    fontSize: 15,
  },
  postName: {
    fontSize: 16,
    color: 'black',
    marginLeft: 5,
  },
});
