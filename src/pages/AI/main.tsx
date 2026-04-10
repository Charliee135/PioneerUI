import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ImageBackground,
  PanResponder,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import {DatePicker} from '../../components/DatePicker';
import {PeopleCount} from '../../components/PeopleCount';
import {ThemePicker} from '../../components/ThemeSelect';
import {PickContainer} from '../../components/PickContainer';
import {styles} from './styles/mainStyle';

const {width, height} = Dimensions.get('window');

const bgImg = require('../../../assets/Image/BgImg/WechatIMG2332.jpeg');
const mapImg = require('../../../assets/Image/ChooseImg/earth.png');
const calendarImg = require('../../../assets/Image/ChooseImg/C.png');
const peopleCountImg = require('../../../assets/Image/ChooseImg/people.png');
const themeImg = require('../../../assets/Image/ChooseImg/water-slide.png');
const addressIcon = require('../../../assets/Icon/定位.png');

const MAX_PULL_DISTANCE = Math.min(height * 0.3, 260);
const MAX_DROP_PROGRESS = 0.18;
const SNAP_THRESHOLD = 0.45;
const INITIAL_CURTAIN_TOP = 0;
const EXPANDED_CURTAIN_TOP = 0;
const INITIAL_CURTAIN_HEIGHT = height * 0.74;
const EXPANDED_CURTAIN_HEIGHT = height * 0.25;
const INITIAL_CURTAIN_WIDTH = width;
const EXPANDED_CURTAIN_WIDTH = width;
const INITIAL_PLANE_TOP = INITIAL_CURTAIN_TOP + INITIAL_CURTAIN_HEIGHT - 130;
const EXPANDED_PLANE_TOP = EXPANDED_CURTAIN_TOP + EXPANDED_CURTAIN_HEIGHT - 130;

interface PlaneProps {
  animatedStyle: {
    top?: Animated.AnimatedInterpolation<string | number>;
    transform: Array<{scale: Animated.AnimatedInterpolation<string | number>}>;
  };
  panHandlers: ReturnType<typeof PanResponder.create>['panHandlers'];
}

export function Plane({animatedStyle, panHandlers}: PlaneProps) {
  return (
    <Animated.View style={[styles.plane, animatedStyle]} {...panHandlers}>
      <LottieView
        source={require('../../../assets/Lottie/plane.json')}
        style={styles.planeLottie}
        autoPlay
        loop
      />
    </Animated.View>
  );
}

const AI = ({navigation, route}: any): React.ReactElement => {
  const [selectedLocation, setSelectedLocation] = useState('—');
  const [isExpanded, setIsExpanded] = useState(false);

  // dragProgress 统一表示展开进度：
  // 0 是默认首屏，1 是完全展开，负值是下拉时的轻微放大过冲。
  // 用单一进度值替代之前的双值叠加，可以明显减少频闪和重复回弹。
  const dragProgress = useRef(new Animated.Value(0)).current;
  const currentProgressRef = useRef(0);

  useEffect(() => {
    if (route.params?.selectedLocation) {
      setSelectedLocation(route.params.selectedLocation);
    }
  }, [route.params?.selectedLocation]);

  const snapToProgress = (targetProgress: number) => {
    currentProgressRef.current = targetProgress;
    setIsExpanded(targetProgress >= 0.98);
    Animated.spring(dragProgress, {
      toValue: targetProgress,
      damping: 18,
      mass: 0.9,
      stiffness: 180,
      useNativeDriver: false,
    }).start();
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_, gestureState) => {
          return (
            Math.abs(gestureState.dy) > Math.abs(gestureState.dx) &&
            Math.abs(gestureState.dy) > 6
          );
        },
        onPanResponderGrant: () => {
          dragProgress.stopAnimation((value: number) => {
            currentProgressRef.current = value;
          });
        },
        onPanResponderMove: (_, gestureState) => {
          const nextProgress = Math.max(
            -MAX_DROP_PROGRESS,
            Math.min(
              1,
              currentProgressRef.current - gestureState.dy / MAX_PULL_DISTANCE,
            ),
          );
          dragProgress.setValue(nextProgress);
        },
        onPanResponderRelease: (_, gestureState) => {
          const releaseProgress = Math.max(
            -MAX_DROP_PROGRESS,
            Math.min(
              1,
              currentProgressRef.current - gestureState.dy / MAX_PULL_DISTANCE,
            ),
          );
          const shouldExpand =
            gestureState.vy < -0.65 || releaseProgress >= SNAP_THRESHOLD;
          snapToProgress(shouldExpand ? 1 : 0);
        },
        onPanResponderTerminate: () => {
          snapToProgress(currentProgressRef.current >= SNAP_THRESHOLD ? 1 : 0);
        },
      }),
    [dragProgress],
  );

  const revealProgress = dragProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const curtainTop = dragProgress.interpolate({
    inputRange: [-MAX_DROP_PROGRESS, 0, 1],
    outputRange: [INITIAL_CURTAIN_TOP + height * 0.02, INITIAL_CURTAIN_TOP, EXPANDED_CURTAIN_TOP],
    extrapolate: 'clamp',
  });

  const curtainHeight = dragProgress.interpolate({
    inputRange: [-MAX_DROP_PROGRESS, 0, 1],
    outputRange: [
      INITIAL_CURTAIN_HEIGHT + height * 0.02,
      INITIAL_CURTAIN_HEIGHT,
      EXPANDED_CURTAIN_HEIGHT,
    ],
    extrapolate: 'clamp',
  });

  const curtainWidth = dragProgress.interpolate({
    inputRange: [-MAX_DROP_PROGRESS, 0, 1],
    outputRange: [
      INITIAL_CURTAIN_WIDTH + 10,
      INITIAL_CURTAIN_WIDTH,
      EXPANDED_CURTAIN_WIDTH,
    ],
    extrapolate: 'clamp',
  });

  const curtainRadius = dragProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [84, 40],
    extrapolate: 'clamp',
  });

  // 飞机的纵向位置直接和背景展开后的几何状态绑定，
  // 横向始终由样式固定在屏幕正中间。
  const planeTop = dragProgress.interpolate({
    inputRange: [-MAX_DROP_PROGRESS, 0, 1],
    outputRange: [INITIAL_PLANE_TOP + 10, INITIAL_PLANE_TOP, EXPANDED_PLANE_TOP],
    extrapolate: 'clamp',
  });

  const planeScale = dragProgress.interpolate({
    inputRange: [-MAX_DROP_PROGRESS, 0, 1],
    outputRange: [1.08, 1, 0.6],
    extrapolate: 'clamp',
  });

  const contentOpacity = revealProgress.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [0, 0, 1],
    extrapolate: 'clamp',
  });

  const contentTranslateY = revealProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [96, 0],
    extrapolate: 'clamp',
  });

  const contentScale = revealProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.96, 1],
    extrapolate: 'clamp',
  });

  const handleSureButtonPress = () => {
    navigation.navigate('dayRoute', {selectedAddress: selectedLocation});
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <View style={styles.backgroundBase} />

      <Animated.View
        style={[
          styles.curtainContainer,
          {
            top: curtainTop,
            width: curtainWidth,
            height: curtainHeight,
            borderBottomLeftRadius: curtainRadius,
            borderBottomRightRadius: curtainRadius,
          },
        ]}>
        <ImageBackground
          source={bgImg}
          style={styles.background}
          imageStyle={styles.backgroundImage}
        />
      </Animated.View>

      <Plane
        panHandlers={panResponder.panHandlers}
        animatedStyle={{
          top: planeTop,
          transform: [{scale: planeScale}],
        }}
      />
      <Animated.View
        pointerEvents={isExpanded ? 'auto' : 'none'}
        style={[
          styles.panelContainer,
          {
            opacity: contentOpacity,
            transform: [{translateY: contentTranslateY}, {scale: contentScale}],
          },
        ]}>
        <ScrollView
          style={styles.panelScroll}
          contentContainerStyle={styles.panelScrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}>
          <View style={styles.panelHeader}>
            <View>
              <Text style={styles.panelEyebrow}>快速设置</Text>
            </View>
          </View>

          <View style={styles.cardGrid}>
            <View style={styles.infoCard}>
              <View style={styles.infoCardIconWrap}>
                <Image style={styles.icon} source={peopleCountImg} />
              </View>
              <Text style={styles.infoCardLabel}>出行人数</Text>
              <View style={styles.infoCardControl}>
                <PeopleCount />
              </View>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoCardIconWrap}>
                <Image style={styles.icon} source={themeImg} />
              </View>
              <Text style={styles.infoCardLabel}>旅行主题</Text>
              <View style={styles.infoCardControl}>
                <ThemePicker />
              </View>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoCardIconWrap}>
                <Image style={styles.icon} source={mapImg} />
              </View>
              <Text style={styles.infoCardLabel}>目的地</Text>
              <View style={styles.infoCardControl}>
                <PickContainer
                  onSelectLocation={location => setSelectedLocation(location)}
                  text={selectedLocation}
                  imageUrl={addressIcon}
                />
              </View>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoCardIconWrap}>
                <Image style={styles.icon} source={calendarImg} />
              </View>
              <Text style={styles.infoCardLabel}>出行日期</Text>
              <View style={styles.infoCardControl}>
                <DatePicker />
              </View>
            </View>
          </View>

          <View style={styles.footerCard}>
            <View style={styles.footerTextWrap}>
              <Text style={styles.footerTitle}>准备开始这次旅程了吗？</Text>
              <Text style={styles.footerSubtitle}>
                AI 会根据你的目的地、主题和日期，生成更贴合你的路线。
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.92}
              onPress={handleSureButtonPress}
              style={styles.sureButtonContainer}>
              <Text style={styles.sureButtonText}>一键生成</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

export default AI;
