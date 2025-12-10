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
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  dayBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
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
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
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
});
