import {StyleSheet, Dimensions, Platform} from 'react-native';

const {width, height} = Dimensions.get('window');

// 卡片尺寸常量
export const CARD_WIDTH = 140;
export const CARD_MARGIN = 15;
export const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
    color: '#000',
    backgroundColor: 'rgba(255,255,255,0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    overflow: 'hidden',
  },
  drawerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 100, // 减小高度，只给卡片空间
    zIndex: 5,
  },
  drawerContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  dayCard: {
    width: CARD_WIDTH,
    height: 80, // 稍微减小高度
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 15,
    padding: 10,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 2,
  },
  selectedDayCard: {
    transform: [{scale: 1.05}],
  },
  dayBadge: {
    // alignSelf: 'flex-start', // 改为填满或者两端对齐
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    width: '100%', // 占满卡片顶部宽度
  },
  dayBadgeText: {
    fontSize: 12, // 稍微调大一点
    fontWeight: 'bold',
  },
  weatherBadgeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff', // 改为纯白背景，更明显
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12, // 更圆润的胶囊形状
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, // 增加立体感
  },
  weatherBanner: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 100 : 70,
    alignSelf: 'center',
    zIndex: 100,
    width: width * 0.9,
    backgroundColor: 'rgba(44, 62, 80, 0.95)', // 改为深蓝灰色，与地图形成强对比
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    // borderWidth: 1, // 去掉边框
    // borderColor: '#FFE082',
  },
  bannerContent: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff', // 白色文字
  },
  dayInfo: {
    marginTop: 4,
  },
  dayDate: {
    fontSize: 10,
    color: '#999',
    marginBottom: 2,
  },
  dayTitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  markerContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  markerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // Bottom Sheet 内部样式
  contentContainer: {
    flex: 1,
  },
  sheetHeader: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  detailItemContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineContainer: {
    width: 20,
    alignItems: 'center',
    marginRight: 15,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
    zIndex: 2,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    marginVertical: -2,
  },
  detailContent: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
  },
  // 新增样式
  // 1. Starting Point 样式
  startCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E88E5', // 深蓝色
    borderRadius: 12,
    padding: 15,
    shadowColor: '#1E88E5',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  startDesc: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },

  // 2. Dining 样式
  diningCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD', // 浅蓝色背景
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3', // 左侧深色条
  },
  diningContent: {
    flex: 1,
    marginLeft: 10,
  },
  diningTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1565C0', // 深蓝文字
  },
  diningDesc: {
    fontSize: 12,
    color: '#546E7A',
    marginTop: 2,
  },

  // 3. Photo Spot 样式
  photoCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1.5,
    // borderColor: '#81D4FA', // 亮蓝色边框
    borderColor: '#26C6DA', // 亮蓝色边框
    borderStyle: 'dashed', // 虚线边框
  },
  photoInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoImage: {
    width: 65,
    height: 65,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
  },
  showPhotoWall: {
    position: 'absolute',
    top: -10,
    right: -5,
    zIndex: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  photoContent: {
    flex: 1,
  },
  photoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    // color: '#0277BD',
    color: '#26C6DA',
  },
  photoTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#E1F5FE',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  photoTagText: {
    fontSize: 10,
    color: '#0288D1',
  },

  detailImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 12,
  },
  detailContentContainer: {
    flex: 1,
    // justifyContent: 'space-around',
  },
  detailTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  detailSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    lineHeight: 18,
  },
  detailTag: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#eee',
  },
  detailTagText: {
    fontSize: 10,
    color: '#888',
    fontWeight: '600',
  },
  // --- 新增卡片样式 ---
  // 1. Starting Point 卡片
  startCardContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    // 左侧彩色条由内部 View 实现
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden', // 确保左侧条不溢出
  },
  startColorBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
  },
  startContent: {
    marginLeft: 12,
    flex: 1,
  },
  startTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  startSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  startTimeBadge: {
    alignSelf: 'flex-start',
    // backgroundColor: '#F5F5F5',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  startTimeText: {
    fontSize: 10,
    // color: '#888',
    color: '#AFB42B',
    // color: '#FFC107',
    fontWeight: '600',
  },

  // 2. Dining 卡片 - 丰富版
  diningCardContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  diningImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  diningHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  diningRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  diningPrice: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
  },
  diningTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  diningDishTag: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  diningDishText: {
    fontSize: 10,
    color: '#FF9800',
  },

  // 3. Photo Spot 卡片 - 滑动版
  photoCardContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E1F5FE',
    shadowColor: '#81D4FA',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  photoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  // photoTitle: {
  //   fontSize: 15,
  //   fontWeight: 'bold',
  //   color: '#0288D1',
  //   flex: 1,
  // },
  photoBadge: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  photoBadgeText: {
    fontSize: 10,
    color: '#009688',
    fontWeight: 'bold',
  },
  photoScrollContent: {
    paddingRight: 10,
  },
  photoScrollImage: {
    width: 120,
    height: 90,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
  },
  photoDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    lineHeight: 16,
  },

  // 右侧悬浮按钮
  floatingButton: {
    position: 'absolute',
    top: 110, // Header 下方
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 15,
  },
  // 社区卡片容器
  communityCardWrapper: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    zIndex: 25, // 高于 BottomSheet 和 Map
  },
  communityScrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20, // 给阴影留空间
    paddingTop: 10, // 给顶部留一点空间
  },
  // 社区卡片
  communityCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: width - 60, // 设定固定宽度
    marginRight: 15, // 卡片间距
    shadowColor: '#4A90E2', // 蓝色阴影
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#E3F2FD',
  },
  // 卡片头部
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#E3F2FD',
    marginRight: 10,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  userBadge: {
    fontSize: 10,
    color: '#4A90E2',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
    alignSelf: 'flex-start',
  },
  // 关闭按钮
  closeButton: {
    padding: 6,
    backgroundColor: '#F7F9FC', // 极浅的灰色背景
    borderRadius: 15, // 圆形
  },
  // 卡片内容
  cardContentText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    marginBottom: 12,
  },
  // 图片区域
  cardImages: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  postImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  // 推荐模块
  recommendationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F9FF',
    padding: 10,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#4A90E2',
  },
  recommendationIcon: {
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 6,
  },
  recommendationInfo: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  recommendationDesc: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  expandCard: {
    backgroundColor: '#FFF8E1', // 温馨的淡黄色
    borderRadius: 12,
    padding: 12,
    paddingLeft: 16,
    marginTop: 10, // 与主卡片的间距
    marginLeft: 0,
    shadowColor: '#FFB300',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  navBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    padding: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  showPhotoWallBtn: {
    padding: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
