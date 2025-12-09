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
    alignItems: 'center',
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
  remarkInput: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  remarkInputText: {
    fontSize: 16,
    lineHeight: 22,
  },
  tipIconWrapper: {
    flexDirection: 'row',
  },
  remarkIcon: {
    marginRight: 20,
    // marginBottom: 5,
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
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 1,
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
    fontSize: 17,
    marginBottom: 5,
  },
  // 搜索弹窗背景遮罩
  searchModalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
  },
  // 搜索弹窗容器
  searchModalContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: width,
    height: height * 0.7,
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
  // 搜索弹窗头部
  searchModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  // 搜索弹窗标题
  searchModalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
  },
  // 关闭按钮
  closeButton: {
    padding: 5,
  },
  // 搜索输入框容器
  searchInputContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  // 搜索输入框
  searchInput: {
    borderRadius: 10,
  },
  // 搜索结果列表
  searchResultsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  // 搜索结果单项
  searchResultItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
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
  // 空搜索状态容器
  emptySearchContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  // 空搜索状态文本
  emptySearchText: {
    fontSize: 15,
    color: '#999',
    marginTop: 15,
    textAlign: 'center',
  },
});
