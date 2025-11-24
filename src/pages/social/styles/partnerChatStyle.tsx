import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  headerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#CEEFFF',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    height: 60,
  },
  leftContainer: {
    flexDirection: 'row',
    marginLeft: 12,
    alignItems: 'center',
  },
  leftContent: {
    marginLeft: 10,
  },
  userName: {
    color: 'black',
    fontSize: 17,
    fontWeight: '600',
  },
  bottomWrapper: {
    bottom: 0,
    position: 'absolute',
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#CEEFFF',
    padding: 6,
    paddingVertical: 10,
  },
  input: {
    width: width * 0.7,
    backgroundColor: 'white',
  },
  messagesList: {
    flex: 1,
    padding: 10,
    marginBottom: 60,
  },
  messageContainer: {
    maxWidth: '80%',
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
  },
  senderMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#3EA1FA',
  },
  receiverMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E5EA',
  },
  messageText: {
    color: 'white',
    fontSize: 16,
  },
  messageTime: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginTop: 5,
  },
});
