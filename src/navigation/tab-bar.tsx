import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {Icon} from '@ui-kitten/components';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TAB_ITEMS, TabRouteName} from './tab-config';

const colors = {
  background: '#FFFFFF',
  shadow: '#0F172A',
  primary: '#2563EB',
  primarySoft: '#DBEAFE',
  inactive: '#94A3B8',
  text: '#0F172A',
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
      {/* 用独立容器把底栏整体抬离屏幕底部，形成悬浮卡片感。 */}
      <View style={[styles.container, {marginBottom: Math.max(insets.bottom, 10)}]}>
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
    alignItems: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '92%',
    minHeight: 78,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderRadius: 28,
    shadowColor: colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 12,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconBadgeActive: {
    backgroundColor: colors.primarySoft,
  },
  label: {
    marginTop: 6,
    fontSize: 11,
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
    marginTop: -34,
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 14,
  },
});

export default FloatingTabBar;
