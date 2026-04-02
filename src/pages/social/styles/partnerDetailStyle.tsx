import {StyleSheet, Dimensions, Platform} from 'react-native';

const {height: SCREEN_HEIGHT, width: SCREEN_WIDTH} = Dimensions.get('window');

// 蓝色主色调 - 与 index.tsx 保持一致
export const colors = {
  primary: '#3B82F6',
  primaryLight: '#93C5FD',
  primaryLighter: '#DBEAFE',
  primaryDark: '#1D4ED8',
  accent: '#60A5FA',
  background: '#F8FAFC',
  cardBg: '#FFFFFF',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  border: '#E5E7EB',
  // 温馨的辅助色
  warm: '#FEF3C7',
  warmText: '#D97706',
  soft: '#FCE7F3',
  softText: '#DB2777',
  // 趣味装饰色
  mint: '#D1FAE5',
  mintText: '#059669',
  lavender: '#EDE9FE',
  lavenderText: '#7C3AED',
};

// 背景图原始高度和下拉最大高度
export const HEADER_HEIGHT = SCREEN_HEIGHT * 0.5;
export const HEADER_MAX_HEIGHT = SCREEN_HEIGHT * 0.96;
export const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_HEIGHT;

export const styles = StyleSheet.create({
  // ==================== 容器 ====================
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContainer: {
    flex: 1,
  },

  // ==================== 顶部封面区域 ====================
  heroSection: {
    height: HEADER_HEIGHT,
    overflow: 'hidden',
    backgroundColor: colors.primaryDark,
  },
  heroBackground: {
    width: '100%',
    height: '100%',
  },
  // 顶部渐变遮罩
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  // 底部渐变遮罩
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 240,
  },
  gradientFill: {
    flex: 1,
  },
  // 导航栏
  navBar: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.06,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  navButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  navRightButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  // 下拉提示
  pullHint: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  pullHintText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  headerBadgeRow: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 170,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  headerBadgeSoft: {
    backgroundColor: 'rgba(219,234,254,0.92)',
  },
  headerBadgeText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  headerStoryCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 92,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
  },
  headerStoryTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  headerStoryText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 12,
    lineHeight: 18,
  },
  collapseHint: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  coverCollapseHint: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 36,
    alignItems: 'center',
  },
  collapseHintText: {
    marginLeft: 6,
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },

  // ==================== 滚动内容区域 ====================
  scrollContent: {
    paddingBottom: 120,
  },
  contentShell: {
    marginHorizontal: 16,
    marginTop: -52,
  },

  // ==================== 用户信息卡片 ====================
  userCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: {width: 0, height: 10},
        shadowOpacity: 0.2,
        shadowRadius: 30,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  // 装饰气泡
  decorBubble: {
    position: 'absolute',
    borderRadius: 50,
  },
  decorBubble1: {
    width: 60,
    height: 60,
    backgroundColor: colors.primaryLighter,
    top: -20,
    right: 30,
    opacity: 0.6,
  },
  decorBubble2: {
    width: 30,
    height: 30,
    backgroundColor: colors.warm,
    top: 10,
    right: 10,
    opacity: 0.8,
  },
  decorBubble3: {
    width: 20,
    height: 20,
    backgroundColor: colors.mint,
    top: 60,
    left: 20,
    opacity: 0.7,
  },
  // 头像区域
  avatarContainer: {
    alignItems: 'center',
    marginTop: -48,
    marginBottom: 12,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarTouchable: {
    borderRadius: 52,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: colors.cardBg,
  },
  avatarRing: {
    position: 'absolute',
    top: -6,
    left: -6,
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 2,
    borderColor: colors.primaryLight,
    borderStyle: 'dashed',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: colors.cardBg,
  },
  // 用户名和简介
  userInfoCenter: {
    alignItems: 'center',
    marginBottom: 16,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  verifiedBadge: {
    marginLeft: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userBio: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLighter,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    marginTop: 12,
  },
  locationText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: 5,
  },
  // 用户统计数据
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 3,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },

  // ==================== Tab 栏 ====================
  tabContainer: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: colors.cardBg,
    borderRadius: 18,
    padding: 5,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 6,
  },
  tabItemActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  // Tab 切换指示器动画
  tabIndicator: {
    position: 'absolute',
    bottom: 5,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },

  // ==================== 内容区域 ====================
  contentContainer: {
    paddingTop: 20,
    minHeight: SCREEN_HEIGHT * 0.5,
  },

  // ==================== Me Tab - 旅行信息 ====================
  tripCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  tripCardDecor: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryLighter,
    opacity: 0.5,
  },
  tripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tripIconBg: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.primaryLighter,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tripTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tripRowLast: {
    borderBottomWidth: 0,
  },
  tripLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 10,
    width: 75,
  },
  tripValue: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  // ==================== 标签区域 ====================
  sectionCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  // 标签样式
  tagItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: colors.primaryLighter,
  },
  tagItemAlt: {
    backgroundColor: colors.warm,
  },
  tagItemMint: {
    backgroundColor: colors.mint,
  },
  tagItemLavender: {
    backgroundColor: colors.lavender,
  },
  tagIcon: {
    marginRight: 6,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },
  tagTextAlt: {
    color: colors.warmText,
  },
  tagTextMint: {
    color: colors.mintText,
  },
  tagTextLavender: {
    color: colors.lavenderText,
  },

  // ==================== Footprint Tab ====================
  footprintCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
  },
    }),
  },
  footprintImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  footprintContent: {
    padding: 20,
  },
  footprintTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  footprintStory: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  // 地点标签
  placeTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  placeTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: colors.primaryLighter,
  },
  placeTagText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
  },

  // ==================== Post Tab ====================
  postGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  postColumn: {
    flex: 1,
    gap: 12,
  },
  postCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  postImage: {
    width: '100%',
    resizeMode: 'cover',
  },
  postImageLandscape: {
    height: (SCREEN_WIDTH - 44) / 2 * 0.8,
  },
  postImagePortrait: {
    height: (SCREEN_WIDTH - 44) / 2 * 1.3,
  },
  postInfo: {
    padding: 12,
  },
  postTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 10,
    lineHeight: 20,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  postAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  postAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  postAuthorName: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  postLikes: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.soft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  postLikesText: {
    fontSize: 12,
    color: colors.softText,
    marginLeft: 4,
    fontWeight: '600',
  },

  // ==================== Chat 浮动按钮 ====================
  chatFabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    alignItems: 'center',
  },
  chatFab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: colors.primaryDark,
        shadowOffset: {width: 0, height: 8},
        shadowOpacity: 0.5,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
  },
    }),
  },
  chatFabRipple: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight,
  },
  chatFabEmoji: {
    position: 'absolute',
    fontSize: 20,
  },
  chatFabLabel: {
    marginTop: 8,
    backgroundColor: colors.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  chatFabLabelText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },

  // ==================== 空状态 ====================
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});
