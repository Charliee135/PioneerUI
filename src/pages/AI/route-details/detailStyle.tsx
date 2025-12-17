import {StyleSheet, Dimensions, Platform} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: 'white',
  },
  bgImg: {
    width: width,
    height: height * 0.2,
    // backgroundColor: '#cccccc',
    // backgroundColor:'#87CEEB',
    backgroundColor: '#b8dff4',
    // backgroundColor: '#e6e6e6',
    position: 'absolute',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  bgTitle: {
    fontSize: 35,
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  menu: {
    flex: 1,
    marginTop: height * 0.06,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuLeft: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  tipContainer: {
    width: width * 0.85,
    height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 10,
    paddingHorizontal: 0,
    flexDirection: 'column',
  },
  tipAndStartContainer: {
    alignItems: 'center',
    marginTop: height * 0.22,
  },
  bottom: {
    flex: 1,
    paddingTop: 20,
  },
  startContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 12,
  },
  startLeft: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  cardContainer: {
    width: width * 0.85,
    height: 'auto',
    borderRadius: 15,
    backgroundColor: 'white',
    elevation: 5,
    marginBottom: 20,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 5,
  },
  showImg: {
    width: 80,
    height: 80,
    resizeMode: 'cover',
    borderRadius: 15,
  },
  introduce: {
    flex: 1,
    marginLeft: 10,
  },
  cardTitle: {
    fontSize: 20,
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  locationContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 11,
  },
  locationLabel: {
    fontWeight: '600',
    color: 'black',
    fontStyle: 'italic',
  },
  locationText: {
    flex: 1,
  },
  card: {
    alignItems: 'center',
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 30,
    position: 'relative',
  },
  verticalLine: {
    width: 10,
    backgroundColor: '#b8dff4',
    borderRadius: 20,
    height: 80,
    marginLeft: 20,
    marginBottom: 20,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
    position: 'absolute',
    left: 7,
    right: 0,
    top: 28,
  },
  iconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transportTime: {
    fontSize: 16,
    color: '#8a8a8a',
    marginLeft: 10,
  },
  sureContainer: {
    width: 80,
    height: 40,
    backgroundColor: 'lightblue',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginTop: 35,
    marginRight: 15,
  },
  tip: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#007AFF',
    fontStyle: 'italic',
  },
  tipText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 25,
    color: 'black',
  },
  // 导航应用选择弹窗样式（ActionSheet 底部弹出）
  modalWrapper: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  navigationActionSheet: {
    width: width * 0.99,
    backgroundColor: 'transparent',
    paddingHorizontal: 10,
    paddingBottom: Platform.OS === 'ios' ? 34 : 10, // iOS 安全区域
  },
  // 主内容区域
  actionSheetMainContent: {
    backgroundColor: 'white',
    borderRadius: 14,
    marginBottom: 10, // 与取消按钮的间距
    overflow: 'hidden',
  },
  actionSheetHeader: {
    backgroundColor: 'white',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ebebeb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionSheetTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8e8e93',
    textAlign: 'center',
  },
  actionSheetContent: {
    backgroundColor: 'white',
  },
  actionSheetItem: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ebebeb',
  },
  actionSheetLastItem: {
    borderBottomWidth: 0, // 最后一项不显示底部边框
  },
  actionSheetItemContent: {
    alignItems: 'center',
  },
  actionSheetItemText: {
    fontSize: 18,
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: '400',
  },
  actionSheetItemStatus: {
    fontSize: 14,
    color: '#8e8e93',
  },
  actionSheetItemSubtitle: {
    fontSize: 12,
    color: '#8e8e93',
    marginTop: 4,
    textAlign: 'center',
  },
  // 取消按钮 - 独立的卡片
  actionSheetCancelButton: {
    backgroundColor: 'white',
    borderRadius: 14,
    paddingVertical: 18,
  },
  actionSheetCancelText: {
    fontSize: 20,
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
