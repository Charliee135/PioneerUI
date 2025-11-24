import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  bgView: {
    backgroundColor: '#CEEFFF',
    width: width,
    height: height * 0.2,
  },
  contentWrapper: {
    marginTop: -20,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  content: {
    marginTop: 30,
    paddingBottom: 130,
    // flex: 1,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarContainer: {
    position: 'absolute',
    top: -60,
    alignSelf: 'center',
    zIndex: 1,
  },
  infoContainer: {
    marginTop: 70,
    alignItems: 'center',
  },
  userName: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  fakeName: {
    color: '#333',
    fontSize: 15,
  },
  subsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: width,
    alignItems: 'center',
    marginTop: 10,
  },
  subscript: {
    alignItems: 'center',
    marginLeft: 10,
  },
  title: {
    color: '#333',
    fontSize: 20,
    fontWeight: '500',
    marginLeft: 20,
  },
  choiceWrapper: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingVertical: 30,
  },
  choiceLeft: {
    flexDirection: 'row',
  },
  divider: {
    width: width * 0.95,
    alignSelf: 'center',
  },
});
