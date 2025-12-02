import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  header: {
    marginTop: height * 0.06,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  confirm: {
    marginRight: 14,
    fontSize: 17,
    color: 'black',
    fontWeight: '600',
  },
  title: {
    fontSize: 21,
    color: 'black',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  bookingContainer: {
    flexDirection: 'row',
    width: width * 0.85,
    height: 40,
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    marginTop: 15,
    marginBottom: 20,
    // borderWidth: 1,
  },
  bookText: {
    fontSize: 16,
    color: 'black',
    fontWeight: '500',
  },
  line: {
    width: width * 0.95,
    height: 1.55,
    backgroundColor: '#e6e6e6',
    borderRadius: 5,
    marginBottom: 28,
  },
  input: {
    width: width * 0.85,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14.5,
  },
  // 搜索结果容器
  searchResultsContainer: {
    width: width * 0.85,
    maxHeight: height * 0.4,
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  // 搜索结果列表
  searchResultsList: {
    width: '100%',
  },
  // 搜索结果单项
  searchResultItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  // 搜索结果内容
  searchResultContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // 搜索结果文本容器
  searchResultTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  // 搜索结果地名
  searchResultName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
    marginBottom: 4,
  },
  // 搜索结果地址
  searchResultAddress: {
    fontSize: 13,
    color: '#999',
  },
  // 复制弹窗背景遮罩
  copyModalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
  },
  // 复制弹窗容器
  copyModalContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  // 顶部滑动指示器容器
  dragIndicatorContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  // 滑动指示器
  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
  },
  // 复制弹窗标题
  copyModalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
    textAlign: 'center',
    marginBottom: 20,
  },
  // 复制列表
  copyList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  // 复制列表项
  copyItem: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  // 复制列表项头部
  copyItemHeader: {
    marginRight: 12,
    minWidth: 60,
  },
  // 复制列表项天数
  copyItemDay: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 2,
  },
  // 复制列表项日期
  copyItemDate: {
    fontSize: 13,
    color: '#666',
  },
  // 复制列表项内容
  copyItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  // 复制列表项文本容器
  copyItemTextContainer: {
    flex: 1,
    marginLeft: 10,
  },
  // 复制列表项名称
  copyItemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  // 复制列表项地址
  copyItemAddress: {
    fontSize: 12,
    color: '#999',
  },
  // 复制列表项箭头
  copyItemArrow: {
    marginLeft: 8,
  },
  // 空状态容器
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  // 空状态文本
  emptyText: {
    fontSize: 15,
    color: '#999',
    marginTop: 15,
    textAlign: 'center',
  },
  // 取消按钮
  cancelButton: {
    marginHorizontal: 20,
    marginVertical: 20,
    height: 50,
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 取消按钮文本
  cancelButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
  },
});
