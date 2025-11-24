import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  topWrapper: {
    backgroundColor: '#F2F2F2',
    height: 60,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  menu: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuLeft: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    // alignItems: 'center',
  },
  input: {
    width: width * 0.85,
    borderRadius: 10,
  },
  recommendContainer: {
    alignItems: 'center',
    marginLeft: 10,
    marginRight: 10,
  },
  foodImg: {
    width: 100,
    height: 70,
    borderRadius: 15,
  },
  recommendText: {
    fontSize: 15,
    color: 'black',
    fontWeight: '500',
    marginTop: 5,
  },
  filterContainer: {
    alignItems: 'center',
    // backgroundColor: '#F2F2F2',
    // width: 95,
    borderRadius: 10,
    padding: 5,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  filter: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  filterText: {
    color: 'black',
    fontSize: 16,
  },
  foodContainer: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  bgImg: {
    width: 100,
    height: 90,
    borderRadius: 10,
  },
  foodContent: {
    flex: 1,
    marginLeft: 20,
  },
  foodTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  ratingWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  ratingStars: {
    color: 'orange',
    marginRight: 5,
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 16,
    color: 'orange',
    marginRight: 10,
    fontWeight: 'bold',
  },
  commentText: {
    fontSize: 14,
    color: 'black',
  },
  tagsWrapper: {
    flexDirection: 'row',
    marginTop: 4,
  },
  tagText: {
    fontSize: 12,
    color: '#999',
    marginRight: 5,
    paddingVertical: 2,
    paddingHorizontal: 6,
    backgroundColor: '#f5f5f5',
    borderRadius: 3,
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginTop: 10,
    marginBottom: 4,
  },
  discountWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  discountLabel: {
    fontSize: 15.5,
    fontWeight: 'bold',
    color: 'orange',
    marginRight: 10,
    marginLeft: 7,
  },
  discountText: {
    fontSize: 13.5,
    color: '#666',
  },
});
