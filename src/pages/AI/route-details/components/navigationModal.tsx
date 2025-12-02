import {Modal} from '@ui-kitten/components';
import React, {useEffect, useRef} from 'react';
import {View, Text, TouchableOpacity, Animated, Dimensions} from 'react-native';
import {styles} from '../detailStyle';

const {height} = Dimensions.get('window');

/**
 * 导航 APP 选择弹窗（底部弹出样式，带滑动动画）
 */
interface NavigationApp {
  name: string;
  subtitle?: string;
  installed?: boolean;
}

export const NavigationModal = ({
  visible,
  onClose,
  onSelectApp,
}: {
  visible: boolean;
  onClose: () => void;
  onSelectApp: (appName: string) => void;
}): React.ReactElement => {
  const apps: NavigationApp[] = [
    {name: '高德地图', installed: true},
    {name: '百度地图', subtitle: '精准导航，实时公交', installed: true},
    {name: 'Apple 地图', installed: true},
  ];

  // 动画值：从屏幕底部滑上来
  // 使用一个足够大的值（400）确保初始时在屏幕外
  const slideAnim = useRef(new Animated.Value(400)).current;

  useEffect(() => {
    if (visible) {
      // 显示动画：滑到底部位置
      Animated.spring(slideAnim, {
        toValue: 250,
        useNativeDriver: true,
        tension: 65, // 弹簧张力
        friction: 11, // 摩擦力
      }).start();
    } else {
      // 隐藏动画：滑回屏幕外
      Animated.timing(slideAnim, {
        toValue: 400,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slideAnim]);

  return (
    <Modal
      visible={visible}
      backdropStyle={styles.backdrop}
      onBackdropPress={onClose}
      style={styles.modalWrapper}>
      <Animated.View
        style={[
          styles.navigationActionSheet,
          {
            transform: [{translateY: slideAnim}],
          },
        ]}>
        {/* 主内容区域 */}
        <View style={styles.actionSheetMainContent}>
          {/* 标题 */}
          <View style={styles.actionSheetHeader}>
            <Text style={styles.actionSheetTitle}>请选择地图</Text>
          </View>

          {/* 应用列表 */}
          <View style={styles.actionSheetContent}>
            {apps.map((app, index) => (
              <TouchableOpacity
                key={app.name}
                style={styles.actionSheetItem}
                onPress={() => onSelectApp(app.name)}
                activeOpacity={0.7}>
                <View style={styles.actionSheetItemContent}>
                  <Text style={styles.actionSheetItemText}>
                    {app.name}
                    {app.installed && (
                      <Text style={styles.actionSheetItemStatus}>（安装）</Text>
                    )}
                  </Text>
                  {app.subtitle && (
                    <Text style={styles.actionSheetItemSubtitle}>
                      {app.subtitle}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}

            {/* 更多选项 */}
            <TouchableOpacity
              style={[styles.actionSheetItem, styles.actionSheetLastItem]}
              activeOpacity={0.7}>
              <Text style={styles.actionSheetItemText}>更多...</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 取消按钮 - 独立卡片 */}
        <TouchableOpacity
          style={styles.actionSheetCancelButton}
          onPress={onClose}
          activeOpacity={0.7}>
          <Text style={styles.actionSheetCancelText}>取消</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
};
