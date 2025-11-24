import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  searchWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor:'white'
  },
  addContainer: {
    width: width,
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  searchContainer: {
    width: 280,
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: '#F0F2F5',
    // backgroundColor: '#e6e6e6',
    // backgroundColor: '#EFEFEF',
    // backgroundColor: '#F5F7FA',
    flexDirection: 'row',
    borderRadius: 6,
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: 'black',
    fontSize: 21,
    fontWeight: '600',
  },
  placeholder: {
    fontSize: 14,
    marginLeft: 10,
  },
  locationRecommend: {
    flexDirection: 'row',
    // alignItems: 'center',
    marginTop: 8,
  },
  recommendText: {
    fontSize: 13,
    fontWeight: '400',
  },
  remarkBox: {
    marginTop: 15,
  },
  tipWrapper: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    alignItems: 'flex-start',
    borderRadius: 5,
    marginTop: 3,
  },
  tipText: {
    marginLeft: 10,
    fontSize: 17,
  },
  tipIconWrapper: {
    flexDirection: 'row',
    marginTop: 15,
  },
  remarkIcon: {
    marginRight: 20,
  },
  cardWrapper: {
    flexDirection: 'row',
    marginTop: 8,
    marginRight: 10,
  },
  recommendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
    width: 200,
  },
  recommendImg: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 8,
  },
  textContainer: {
    flex: 1,
  },
  locationText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
    textAlign: 'justify',
  },
  iconContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginLeft: 5,
  },
  createBox: {
    marginTop: 18,
    height: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  createText: {
    marginLeft: 10,
    fontSize: 17,
  },
  input: {
    marginLeft: 5,
    fontSize: 13,
    maxHeight: 35,
    textAlign: 'auto',
    paddingVertical: 5,
  },
  addContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    height: 35,
    justifyContent: 'space-between',
  },
  addTitle: {
    fontWeight: '700',
    marginBottom: 5,
  },
});
