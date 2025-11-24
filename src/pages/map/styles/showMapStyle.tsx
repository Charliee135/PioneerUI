import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    // backgroundColor: '#3b5c50',
    // backgroundColor: '#274d3d',
    // backgroundColor: '#2e4d44',
    // opacity: 0.8,
  },
  mapContainer: {
    width: width,
    height: height * 0.6,
    backgroundColor: '#1D4A85',
    // backgroundColor: 'blue',
    position: 'relative',
    paddingHorizontal: 2,
  },
  blurOverlay: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: 80,
  },
  avatar: {
    position: 'absolute',
    top: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width,
  },
  button: {
    width: 50,
    height: 40,
    backgroundColor: 'white',
    opacity: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  buttonContainer: {
    position: 'absolute',
    // alignItems: 'center',
    top: height * 0.475,
    marginLeft: 12,
  },
  coverContainer: {
    position: 'absolute',
    right: 20,
    top: 180,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  cover: {
    borderRadius: 20,
    resizeMode: 'cover',
    marginBottom: 15,
    borderWidth: 1.5,
    borderColor: 'white',
  },
  defaultImage: {
    width: 60,
    height: 60,
  },
  selectedImage: {
    width: 68,
    height: 68,
  },
  clickedBorder: {
    borderWidth: 3,
    borderColor: 'gold',
    // borderColor: '#007AFF',
  },
  content: {
    flex: 1,
    paddingBottom: 80,
  },
  contentContainer: {
    paddingHorizontal: 15,
  },
  wrapper: {
    marginBottom: 20,
  },
  introText: {
    textAlign: 'justify',
    color: 'white',
    fontSize: 15,
    lineHeight: 22,
  },
  title: {
    color: 'black',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
  },
  storyImg: {
    width: width * 0.3,
    height: width * 0.2,
    borderRadius: 5,
    resizeMode: 'cover',
  },
  storyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 18,
    width: width * 0.28,
  },
  storyText: {
    color: 'white',
    marginTop: 4,
    fontSize: 13,
    textAlign: 'center',
  },
  country: {
    color: 'white',
    fontSize: 25,
    fontWeight: '500',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 10,
  },
  flatList: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
  },
});
