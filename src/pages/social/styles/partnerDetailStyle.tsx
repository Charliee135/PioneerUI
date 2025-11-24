import {StyleSheet, Dimensions} from 'react-native';

const {height: SCREEN_HEIGHT, width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  image: {
    height: SCREEN_HEIGHT * 0.63,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientOverlay: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  imageOverlay: {
    width: '100%',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'rgba(255, 0, 0, 0)',
  },
  title: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  descrip: {
    color: 'white',
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 5,
  },
  subtitle: {
    color: 'white',
    fontSize: 15,
    textAlign: 'center',
  },
  scrollView: {
    paddingHorizontal: 15,
    // paddingVertical: 10,
    flex: 1,
    paddingBottom: 80,
  },
  aboutSection: {
    marginBottom: 20,
  },
  interestSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    bottom: 130,
    width: width,
  },
  body: {
    marginTop: 150,
  },
  about: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  aboutContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    maxWidth: width * 0.21,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginBottom: 10,
    marginRight: 6,
    height: 34,
  },
  meText: {
    fontSize: 13,
    marginLeft: 5,
  },
  content: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  aboutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  tripContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    maxWidth: 400,
  },
  tripTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'black',
    marginLeft: 5,
  },
  footPrintContainer: {
    justifyContent: 'center',
  },
  postContainer: {
    width: '100%',
    borderColor: 'grey',
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 3,
  },
  postImg: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  iconContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    marginLeft: 35,
  },
  introText: {
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  userName: {
    fontWeight: '500',
    color: 'black',
    fontSize: 15,
  },
  landscape: {
    height: width * 0.45,
  },
  portrait: {
    height: width * 0.6,
  },
  postWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: '49%',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  chatButton: {
    position: 'absolute',
    bottom: 20,
    left: 270,
    right: 20,
    // backgroundColor: '#E6B981',
    backgroundColor: 'white',
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 3,
  },

  chatButtonText: {
    color: '#98D7FE',
    fontSize: 16,
    fontWeight: '600',
  },
  aboutContainerWrapper: {
    marginRight: 2,
    borderRadius: 20,
    overflow: 'hidden', // 确保模糊效果不会超出圆角
    height: 36,
    maxWidth: width * 0.27,
    marginBottom: 8,
  },
  absoluteBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  aboutContainerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    height: '100%',
  },
});
