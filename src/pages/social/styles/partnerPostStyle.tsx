import {Dimensions, StyleSheet, Platform} from 'react-native';

const {width} = Dimensions.get('window');

// 蓝色主色调
const colors = {
  primary: '#3B82F6',
  primaryLight: '#93C5FD',
  primaryDark: '#1D4ED8',
  // background: '#FFFFFF',
  background:'#F8FAFC',
  cardBg: '#FFFFFF',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  tagMale: '#5DADE2',
  tagFemale: '#F8B4D9',
  tagBg: '#F3F4F6',
};

export const styles = StyleSheet.create({
  // 页面容器
  pageContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // 顶部搜索栏
  searchHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    backgroundColor: colors.background,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: colors.textSecondary,
  },
  // 筛选标签栏
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 10,
  },
  filterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  filterItemActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    color: colors.textSecondary,
    marginLeft: 6,
    fontWeight: '500',
    fontSize: 13,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  // 卡片容器 - 移除 overflow hidden
  container: {
    backgroundColor: colors.cardBg,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    // iOS 阴影
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  contentContainer: {
    flexDirection: 'row',
    padding: 14,
  },
  // 头像区域
  avatarSection: {
    alignItems: 'center',
    marginRight: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
  },
  genderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  genderBadgeMale: {
    backgroundColor: '#DBEAFE',
  },
  genderBadgeFemale: {
    backgroundColor: '#FCE7F3',
  },
  genderIcon: {
    width: 14,
    height: 14,
  },
  genderText: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 3,
  },
  genderTextMale: {
    color: colors.tagMale,
  },
  genderTextFemale: {
    color: colors.tagFemale,
  },
  // 内容区域
  infoSection: {
    flex: 1,
  },
  // 用户名和简介
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  userName: {
    fontWeight: '600',
    color: colors.textPrimary,
    fontSize: 15,
  },
  introText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  // 标签区域
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    gap: 6,
  },
  textContainer: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  tagPosts: {
    backgroundColor: colors.tagMale,
  },
  tagPostsFemale: {
    backgroundColor: colors.tagFemale,
  },
  tagDefault: {
    backgroundColor: colors.tagBg,
  },
  text: {
    color: colors.textPrimary,
    fontSize: 11,
    fontWeight: '500',
  },
  textWhite: {
    color: '#FFFFFF',
  },
  // 时间和目的地信息
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoIcon: {
    marginRight: 4,
  },
  timeTitleText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  timeText: {
    fontSize: 12,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  // 图片展示区域
  imageRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 6,
  },
  bgImg: {
    flex: 1,
    height: 90,
    borderRadius: 8,
  },
  // 列表内容容器
  listContent: {
    paddingTop: 4,
    paddingBottom: 80,
  },
});
