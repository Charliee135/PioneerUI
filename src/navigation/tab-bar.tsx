import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {Icon} from '@ui-kitten/components';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TAB_ITEMS, TabRouteName} from './tab-config';
import {
  getTabBarContainerBottomPadding,
  TAB_BAR_BASE_HEIGHT,
} from './tab-bar-layout';
import {settingsTheme} from '../pages/settings/constants/theme';

const colors = {
  background: '#FFFDFC',
  surface: settingsTheme.colors.surface,
  border: '#D9E8FB',
  shadow: '#8DB9F2',
  primary: '#8DB9F2',
  primarySoft: '#EEF6FF',
  inactive: '#B5C2D3',
  text: '#4D6685',
};

const FloatingTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps): React.ReactElement => {
  const insets = useSafeAreaInsets();

  const handlePress = (routeName: TabRouteName, index: number) => {
    const route = state.routes[index];
    const isFocused = state.index === index;
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (routeName === 'plannerEntry') {
      // 中间按钮不切换 tab，而是直接提升到根栈打开主规划页。
      navigation.getParent()?.navigate('main' as never);
      return;
    }

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  return (
    <View pointerEvents="box-none" style={styles.wrapper}>
      {/* 贴底布局只保留顶部圆角，让底栏更像页面自然延伸出来的一部分。 */}
      <View
        style={[
          styles.container,
          {paddingBottom: getTabBarContainerBottomPadding(insets.bottom)},
        ]}>
        {/* 单独绘制顶部描边层，让分界线能够贴合两侧圆角。 */}
        <View pointerEvents="none" style={styles.topBorderArc} />
        {TAB_ITEMS.map((item, index) => {
          const isFocused = state.index === index;
          const descriptor = descriptors[state.routes[index].key];
          const iconName =
            isFocused && item.activeIcon ? item.activeIcon : item.icon;

          if (item.isFloatingAction) {
            return (
              <View key={item.routeName} style={styles.fabSlot}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={descriptor.options.tabBarAccessibilityLabel}
                  accessibilityState={isFocused ? {selected: true} : {}}
                  onPress={() => handlePress(item.routeName, index)}
                  activeOpacity={0.9}
                  style={styles.fabButton}>
                  {/* 悬浮主按钮保持更强的品牌色和更大的点击面积。 */}
                  <Icon
                    name={iconName}
                    width={28}
                    height={28}
                    fill={colors.background}
                  />
                </TouchableOpacity>
              </View>
            );
          }

          return (
            <TouchableOpacity
              key={item.routeName}
              accessibilityRole="button"
              accessibilityLabel={descriptor.options.tabBarAccessibilityLabel}
              accessibilityState={isFocused ? {selected: true} : {}}
              onPress={() => handlePress(item.routeName, index)}
              activeOpacity={0.85}
              style={styles.tabButton}>
              {/* 选中态增加柔和底色，让视觉焦点更稳定，不只依赖文字变色。 */}
              <View style={[styles.iconBadge, isFocused && styles.iconBadgeActive]}>
                <Icon
                  name={iconName}
                  width={22}
                  height={22}
                  fill={isFocused ? colors.primary : colors.inactive}
                />
              </View>
              <Text style={[styles.label, isFocused && styles.labelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '100%',
    minHeight: TAB_BAR_BASE_HEIGHT,
    paddingHorizontal: 16,
    paddingTop: 6,
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: -4,
    },
    elevation: 18,
  },
  topBorderArc: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 28,
    borderTopWidth: 1.5,
    borderColor: colors.border,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 2,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconBadgeActive: {
    backgroundColor: colors.primarySoft,
  },
  label: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: '600',
    color: colors.inactive,
  },
  labelActive: {
    color: colors.text,
  },
  fabSlot: {
    flex: 1,
    alignItems: 'center',
  },
  fabButton: {
    marginTop: -18,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderWidth: 5,
    borderColor: colors.surface,
    shadowColor: colors.primary,
    shadowOpacity: 0.24,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 14,
  },
});

export default FloatingTabBar;
