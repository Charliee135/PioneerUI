import React, {useRef, useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Animated,
  PanResponder,
  Dimensions,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.65;
const CARD_HEIGHT = CARD_WIDTH * 0.65;
const AUTO_SCROLL_INTERVAL = 3000;

const Carousel3D = ({photos = []}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;
  const autoScrollTimer = useRef(null);

  const scrollToNext = () => {
    Animated.timing(animation, {
      toValue: -CARD_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      animation.setValue(0);
      setCurrentIndex(prevIndex => (prevIndex + 1) % photos.length);
    });
  };

  const scrollToPrev = () => {
    Animated.timing(animation, {
      toValue: CARD_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      animation.setValue(0);
      setCurrentIndex(prevIndex =>
        prevIndex === 0 ? photos.length - 1 : prevIndex - 1,
      );
    });
  };

  const startAutoScroll = () => {
    stopAutoScroll();
    autoScrollTimer.current = setInterval(scrollToNext, AUTO_SCROLL_INTERVAL);
  };

  const stopAutoScroll = () => {
    if (autoScrollTimer.current) {
      clearInterval(autoScrollTimer.current);
      autoScrollTimer.current = null;
    }
  };

  useEffect(() => {
    if (!isPaused) {
      startAutoScroll();
    }
    return () => stopAutoScroll();
  }, [isPaused]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, {dx, dy}) => {
        // 只有当水平滑动距离大于垂直滑动距离，且水平滑动距离大于10时，才接管手势
        return Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10;
      },
      onPanResponderGrant: () => {
        stopAutoScroll();
      },
      onPanResponderMove: (_, {dx}) => {
        animation.setValue(dx);
      },
      onPanResponderRelease: (_, {dx}) => {
        if (dx < -50) {
          scrollToNext();
        } else if (dx > 50) {
          scrollToPrev();
        } else {
          Animated.spring(animation, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
        if (!isPaused) startAutoScroll();
      },
    }),
  ).current;

  const renderCard = (photo, index) => {
    const isCurrentCard = index === currentIndex;
    const isPrevCard =
      index === (currentIndex - 1 + photos.length) % photos.length;
    const isNextCard = index === (currentIndex + 1) % photos.length;

    if (!isCurrentCard && !isPrevCard && !isNextCard) return null;

    const translateX = animation.interpolate({
      inputRange: [-CARD_WIDTH, 0, CARD_WIDTH],
      outputRange: [
        isCurrentCard ? -CARD_WIDTH : isNextCard ? 0 : -CARD_WIDTH * 2,
        isCurrentCard ? 0 : isPrevCard ? -CARD_WIDTH : CARD_WIDTH,
        isCurrentCard ? CARD_WIDTH : isPrevCard ? 0 : CARD_WIDTH * 2,
      ],
    });

    const opacity = animation.interpolate({
      inputRange: [-CARD_WIDTH, 0, CARD_WIDTH],
      outputRange: [
        isCurrentCard ? 0 : isNextCard ? 1 : 0,
        isCurrentCard ? 1 : 0.5,
        isCurrentCard ? 0 : isPrevCard ? 1 : 0,
      ],
    });

    const scale = animation.interpolate({
      inputRange: [-CARD_WIDTH, 0, CARD_WIDTH],
      outputRange: [
        isCurrentCard ? 0.8 : 1,
        isCurrentCard ? 1 : 0.8,
        isCurrentCard ? 0.8 : 1,
      ],
    });

    const rotate = animation.interpolate({
      inputRange: [-CARD_WIDTH, 0, CARD_WIDTH],
      outputRange: [
        isCurrentCard ? '10deg' : '0deg',
        isCurrentCard ? '0deg' : '0deg',
        isCurrentCard ? '-10deg' : '0deg',
      ],
    });

    const zIndex = isCurrentCard ? 2 : 1;

    return (
      <Animated.View
        key={index}
        style={[
          styles.card,
          {
            transform: [{translateX}, {scale}, {rotate}],
            opacity,
            zIndex,
          },
        ]}>
        <Image
          source={typeof photo === 'string' ? {uri: photo} : photo}
          style={styles.image}
          resizeMode="cover"
        />
      </Animated.View>
    );
  };

  return (
    <TouchableWithoutFeedback onPress={() => setIsPaused(!isPaused)}>
      <View style={styles.container}>
        <View style={styles.carouselContainer} {...panResponder.panHandlers}>
          {photos.map((photo, index) => renderCard(photo, index))}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselContainer: {
    height: CARD_HEIGHT * 1.2,
    width: CARD_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: 'white',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default Carousel3D;
