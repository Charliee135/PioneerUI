import {Icon} from '@ui-kitten/components';
import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
} from 'react-native';

const {width} = Dimensions.get('window');

/**
 * 美观的引导提示卡片（页面内嵌，带动画）
 */
export const TipCard = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}): React.ReactElement | null => {
  // 淡入淡出动画
  const fadeAnim = useRef(new Animated.Value(0)).current;
  // 滑动动画（从上往下）
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      // 显示动画：淡入 + 滑下
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // 隐藏动画：淡出
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, fadeAnim, slideAnim]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.tipCard,
        {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        },
      ]}>
      {/* 渐变背景效果 */}
      <View style={styles.tipCardContent}>
        {/* 左侧图标区域 */}
        <View style={styles.tipIconContainer}>
          <View style={styles.tipIconBg}>
            <Icon name="bulb" width={28} height={28} fill="#FFB800" />
          </View>
        </View>

        {/* 中间文字区域 */}
        <View style={styles.tipTextContainer}>
          <Text style={styles.tipTitle}>使用提示</Text>
          <Text style={styles.tipDescription}>
            长按卡片并拖动，可以自由调整行程顺序
          </Text>
        </View>

        {/* 右侧关闭按钮 */}
        <TouchableOpacity
          style={styles.tipCloseButton}
          onPress={onClose}
          activeOpacity={0.7}>
          <Icon name="close" width={20} height={20} fill="#666" />
        </TouchableOpacity>
      </View>

      {/* 底部动画指示器 */}
      <View style={styles.tipIndicator}>
        <View style={styles.tipIndicatorDot} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  tipCard: {
    width: width * 0.92,
    alignSelf: 'center',
    marginBottom: 16,
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: '#FFF9E6',
    shadowColor: '#FFB800',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#FFE5A0',
    overflow: 'hidden',
  },
  tipCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  tipIconContainer: {
    marginRight: 12,
  },
  tipIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FFB800',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  tipTextContainer: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B6914',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: '#A67C00',
    lineHeight: 20,
  },
  tipCloseButton: {
    padding: 4,
    marginLeft: 8,
  },
  tipIndicator: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  tipIndicatorDot: {
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFD666',
  },
});
