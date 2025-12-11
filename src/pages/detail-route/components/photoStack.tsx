import React, {useState, useRef} from 'react';
import {View, Image, TouchableWithoutFeedback, Animated} from 'react-native';
import {styles} from '../styles/routeStyle';

// 照片堆叠组件
export const PhotoStack = ({
  images,
  defaultImage,
}: {
  images: any[];
  defaultImage: any;
}) => {
  // 只取前3张图片用于堆叠展示
  const stackImages = images ? images.slice(0, 3) : [];

  // 如果没有图片或只有一张图，直接显示
  if (!stackImages || stackImages.length <= 1) {
    return (
      <Image
        source={
          stackImages && stackImages.length > 0 ? stackImages[0] : defaultImage
        }
        resizeMode="cover"
        style={styles.photoImage}
      />
    );
  }

  const [topIndex, setTopIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // 获取当前需要显示的3张图片索引
  const getVisibleImages = () => {
    const visible: number[] = [];
    // 这里的 Math.min 其实总是 <= 3，因为 stackImages 长度最多为 3
    for (let i = 0; i < Math.min(stackImages.length, 3); i++) {
      visible.push((topIndex + i) % stackImages.length);
    }
    return visible.reverse(); // 反转，让第一张在最上面
  };

  const handlePress = () => {
    // 组合动画：先放大+旋转，然后淡出
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1, // 旋转到约15度
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // 动画结束后切换图片并重置状态
      setTopIndex(prev => (prev + 1) % stackImages.length);
      fadeAnim.setValue(1);
      scaleAnim.setValue(1);
      rotateAnim.setValue(0);
    });
  };

  const visibleIndices = getVisibleImages();

  // 旋转插值
  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '15deg'],
  });

  return (
    <>
      <View style={{position: 'relative'}}>
        <TouchableWithoutFeedback onPress={handlePress}>
          <View style={[styles.photoImage, {position: 'relative'}]}>
            {visibleIndices.map((imgIndex, i) => {
              const isTop = i === visibleIndices.length - 1; // 最后一个是顶层
              const isSecond = i === visibleIndices.length - 2;

              // 计算样式
              let cardStyle: any = {
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#fff',
              };

              // 统一使用 Animated.Image 以避免组件切换导致的闪烁
              if (isTop) {
                // 顶层卡片应用动画
                return (
                  <Animated.Image
                    key={`img-${imgIndex}`}
                    source={stackImages[imgIndex]}
                    resizeMode="cover"
                    style={[
                      cardStyle,
                      {
                        opacity: fadeAnim,
                        transform: [{scale: scaleAnim}, {rotate: rotate}],
                        zIndex: 10,
                      },
                    ]}
                  />
                );
              } else {
                // 底层卡片静态样式
                // 根据层级做一点偏移和旋转，制造堆叠感
                const rotateDeg = isSecond ? '5deg' : '-5deg';
                const translateX = isSecond ? 4 : -4;
                const translateY = isSecond ? 2 : 4;

                return (
                  <Animated.Image
                    key={`img-${imgIndex}`}
                    source={stackImages[imgIndex]}
                    resizeMode="cover"
                    style={[
                      cardStyle,
                      {
                        transform: [
                          {rotate: rotateDeg},
                          {translateX},
                          {translateY},
                        ],
                        zIndex: i, // 层级越低越在下面
                        opacity: 0.8 + i * 0.1, // 底下的稍微透明一点
                      },
                    ]}
                  />
                );
              }
            })}
          </View>
        </TouchableWithoutFeedback>
      </View>
    </>
  );
};
