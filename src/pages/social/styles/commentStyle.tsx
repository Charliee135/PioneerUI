import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  cover: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginLeft: 15,
  },
  commentCard: {
    padding: 10,
    width: '100%',
    marginBottom: 10,
    marginTop: 5,
  },
  content: {
    flexDirection: 'row',
  },
  leftContent: {
    marginLeft: 8,
    width: '70%',
  },
  username: {
    fontSize: 16,
    color: 'black',
    fontWeight: '500',
    maxWidth: 150,
  },
  commentText: {
    fontSize: 13,
  },
  text: {
    color: 'black',
    textAlign: 'justify',
    fontSize: 14,
  },
  likeContainer: {
    backgroundColor: '#F0F2F5',
    borderRadius: 30,
    flexDirection: 'row',
    padding: 7,
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 48,
  },
  commentContainer: {
    backgroundColor: '#F0F2F5',
    paddingHorizontal: 20,
    borderRadius: 30,
    flexDirection: 'row',
    padding: 7,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  likeText: {
    color: 'black',
    marginLeft: 3,
    textAlign: 'center',
  },
});
