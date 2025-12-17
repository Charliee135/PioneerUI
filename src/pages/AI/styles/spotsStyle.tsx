import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  swiperContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
  },
  swiper: {
    width: width * 0.9,
    height: height * 0.25,
    borderRadius: 15,
    overflow: 'hidden',
  },
  swiperContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  detailText: {
    fontSize: 25,
    fontStyle: 'italic',
    fontWeight: 'bold',
    color: 'black',
    position: 'absolute',
  },
  guide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginLeft: 8,
    marginBottom: 10,
    fontSize: 21,
    fontWeight: 'bold',
    color: 'black',
  },
  introContainer: {
    marginTop: 10,
    marginHorizontal: 20,
  },
  intro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 5,
  },
  introLeft: {
    flexDirection: 'row',
  },
  label: {
    color: 'black',
    fontSize: 16,
    fontWeight: '600',
    paddingLeft: 10,
  },
  value: {
    fontSize: 16,
    textAlignVertical: 'center',
    textAlign: 'right',
    marginLeft: 25,
    flex: 1,
  },
  contentContainer: {
    width: width,
    alignSelf: 'center',
    padding: 15,
    marginBottom: 10,
    marginTop: 15,
  },
  about: {
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'justify',
  },
  container: {
    marginTop: 10,
  },
  itemContainer: {
    marginRight: 16,
    alignItems: 'center',
  },
  image2: {
    width: 120,
    height: 80,
    borderRadius: 8,
  },
  itemTitle: {
    marginTop: 8,
    fontSize: 14,
    color: 'black',
  },
  commentsList: {
    // marginBottom: 10,
    paddingBottom: 16,
    paddingLeft: 10,
    paddingRight: 10,
  },
  commentContainer: {
    marginTop: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: '#e6e6e6',
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 8,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  date: {
    fontSize: 14,
    color: '#8a8a8a',
  },
  rating: {
    fontSize: 16,
    color: 'blue',
    marginBottom: 8,
    marginLeft: 8,
    fontWeight: '600',
  },
  comment: {
    fontSize: 15,
    marginBottom: 8,
    color: 'black',
  },
  imageList: {
    marginTop: 8,
  },
  image3: {
    width: 120,
    height: 80,
    marginRight: 8,
  },
  noteContainer: {
    position: 'absolute',
    height: 60,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 13,
    borderTopWidth: 1.5,
    borderTopColor: '#cccccc',
  },
  note: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  netizenContainer: {
    marginTop: 20,
  },
  netizenTitle: {
    fontSize: 16,
    color: 'black',
    fontWeight: '500',
    marginBottom: 10,
  },
  row: {
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
  },
  netizenItem: {
    marginLeft: 10,
    backgroundColor: '#e6e6e6',
    borderRadius: 15,
    padding: 5,
    marginBottom: 10,
    width: 'auto',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  netizenText: {
    fontSize: 12,
    color: 'black',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    borderBottomWidth: 1.5,
    borderBottomColor: '#e6e6e6',
    paddingBottom: 10,
    marginBottom: 10,
  },
  navItem: {
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  navText: {
    fontSize: 16,
    color: 'black',
    fontWeight: '500',
  },
  checkmore: {
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 8,
  },
  contentContainer2: {
    width: width,
    padding: 15,
    marginBottom: 20,
  },
  // Photo Spots 样式
  photoSpotContainer: {
    marginRight: 15,
    width: 160,
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000', // 防止图片加载时白底
  },
  photoSpotImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  photoSpotOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.15)', // 稍微加深一点以便文字显示
  },
  // 取景框边角
  cornerTopLeft: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 15,
    height: 15,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  cornerTopRight: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 15,
    height: 15,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 36, // 抬高以避开底部标签
    left: 10,
    width: 15,
    height: 15,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 36, // 抬高以避开底部标签
    right: 10,
    width: 15,
    height: 15,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  // 中心焦点
  focusPoint: {
    position: 'absolute',
    top: '45%', // 稍微靠上一点
    left: '50%',
    width: 20,
    height: 20,
    marginTop: -10,
    marginLeft: -10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusLineH: {
    width: 10,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  focusLineV: {
    height: 10,
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.8)',
    position: 'absolute',
  },
  // 地点标签
  locationTag: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 32,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
});
