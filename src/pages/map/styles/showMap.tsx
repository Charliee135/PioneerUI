import {Dimensions, StyleSheet} from 'react-native';
const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  // 地图区域 - 全屏铺底
  mapFullScreen: {
    ...StyleSheet.absoluteFillObject,
  },
  // 头部用户信息 - 悬浮在地图上
  headerSafeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingTop: height * 0.06,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 8,
    borderRadius: 30,
  },
  userName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  userBio: {
    color: '#ddd',
    fontSize: 12,
  },
  headerActions: {
    flexDirection: 'row',
  },
  // BottomSheet 样式
  bottomSheetBackground: {
    // backgroundColor: '#F5F5F7',
    backgroundColor: 'white',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  bottomSheetHandle: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    width: 40,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  footprintListContainer: {
    paddingLeft: 20,
    marginBottom: 20,
    paddingTop: 10,
  },
  footprintTitle: {
    color: '#666',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  footprintItem: {
    marginRight: 15,
    alignItems: 'center',
  },
  footprintImage: {
    width: 60,
    height: 60,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  footprintImageSelected: {
    borderColor: '#FF9800',
    borderWidth: 2,
    transform: [{scale: 1.1}],
  },
  footprintText: {
    color: '#666',
    fontSize: 12,
    marginTop: 5,
  },
  footprintTextSelected: {
    color: '#FF9800',
    fontWeight: 'bold',
  },
  mainContent: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  countryTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#333',
    fontStyle: 'italic',
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  locationText: {
    color: '#FF9800',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  introText: {
    color: '#666',
    lineHeight: 24,
    fontSize: 15,
    marginBottom: 20,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  storyContainer: {
    marginRight: 15,
    width: 140,
  },
  storyImg: {
    width: 140,
    height: 180,
    borderRadius: 15,
    backgroundColor: '#eee',
  },
  storyText: {
    color: '#333',
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
  },
});
