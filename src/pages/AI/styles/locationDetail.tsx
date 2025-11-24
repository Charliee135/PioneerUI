import {Dimensions, StyleSheet} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgImg: {
    width: width,
    height: height * 0.63,
    resizeMode: 'cover',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  rightHeader: {
    flexDirection: 'row',
    marginRight: 12,
  },
  body: {
    alignItems: 'center',
    marginTop: 280,
  },
  infoContainer: {
    flexDirection: 'row',
  },
  info: {
    marginLeft: 10,
    alignItems: 'flex-start',
  },
  title: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  infoTittle: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
    fontStyle: 'italic',
    textDecorationLine: 'underline',
  },
  infoText: {
    color: 'white',
    marginBottom: 8,
    fontSize: 15,
  },
  gradientOverlay: {
    height: 60,
  },
  imageOverlay: {
    width: '100%',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'rgba(255, 0, 0, 0)',
  },
  scrollView: {
    flex: 1,
    paddingBottom: 60,
    // opacity: 0.9,
  },
  attractCard: {
    width: width * 0.45,
    height: height * 0.14,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    alignItems: 'center',
    elevation: 3,
  },
  attractImg: {
    width: '100%',
    height: '75%',
    resizeMode: 'cover',
  },
  attractText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
    paddingLeft: 5,
    paddingRight: 5,
  },
  introText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  about: {
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'justify',
    color: '#333',
  },
  coverImg: {
    width: width * 0.36,
    height: width * 0.48,
    resizeMode: 'cover',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  coverContainer: {
    backgroundColor: 'white',
    width: width * 0.36,
    paddingBottom: 8,
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 12,
    height: width * 0.58,
  },
  postText: {
    marginTop: 8,
    textAlign: 'center',
    paddingLeft: 4,
    paddingRight: 4,
    color: '#333',
    fontWeight: '500',
  },
  moreContainer: {
    backgroundColor: 'white',
    width: width * 0.15,
    height: width * 0.58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
});
