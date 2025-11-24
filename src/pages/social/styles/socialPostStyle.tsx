import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  postContainer: {
    width: '100%',
    borderColor: 'grey',
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 3,
    marginVertical: 5,
  },
  column: {
    width: '49%',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: 'white',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 0.3,
    borderBottomColor: 'grey',
    // marginBottom: 10,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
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
});
