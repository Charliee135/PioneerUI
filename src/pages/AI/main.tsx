import React, {useRef, useState, useEffect} from 'react';
import {DatePicker} from '../../../components/DatePicker';
import {PeopleCount} from '../../../components/PeopleCount';
import {ThemePicker} from '../../../components/ThemeSelect';
import {PickContainer} from '../../../components/PickContainer';
import {styles} from './styles/mainStyle';
import {
  View,
  Text,
  Animated,
  Easing,
  SafeAreaView,
  Image,
  ImageBackground,
  Dimensions,
} from 'react-native';
import LottieView from 'lottie-react-native';
import {TouchableOpacity} from 'react-native';

const {height} = Dimensions.get('window');

const bgImg = require('../../../assets/Image/BgImg/WechatIMG2332.jpeg');
const mapImg = require('../../../assets/Image/ChooseImg/earth.png');
const calendarImg = require('../../../assets/Image/ChooseImg/C.png');
const peopleCountImg = require('../../../assets/Image/ChooseImg/people.png');
const themeImg = require('../../../assets/Image/ChooseImg/water-slide.png');

const addressIcon = require('../../../assets/Icon/定位.png');

export function Plane({animatedStyle}) {
  return (
    <Animated.View style={[animatedStyle, styles.plane]}>
      <LottieView
        source={require('../../../assets/Lottie/plane.json')}
        style={{width: 240, height: 240}}
        autoPlay
        loop
      />
    </Animated.View>
  );
}

const AI = ({navigation, route}) => {
  const translateY = useRef(new Animated.Value(0)).current; //背景和飞机移动
  const scale = useRef(new Animated.Value(1)).current; // 初始化为1，表示初始大小
  const firstLineOpacity = useRef(new Animated.Value(0)).current;
  const secondLineOpacity = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState('—');

  useEffect(() => {
    if (route.params?.selectedLocation) {
      setSelectedLocation(route.params.selectedLocation);
    }
  }, [route.params?.selectedLocation]);

  const borderRadius = translateY.interpolate({
    inputRange: [-350, 0],
    outputRange: [100, 180],
    extrapolate: 'clamp',
  });

  const startAnimation = () => {
    setVisible(false);
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -height / 2 + 120, // 将飞机上移，使其位于bgImg下边缘
        duration: 800,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.67, // 缩放比例
        duration: 800,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(firstLineOpacity, {
        toValue: 1,
        duration: 600,
        delay: 700,
        useNativeDriver: true,
      }),
      Animated.timing(secondLineOpacity, {
        toValue: 1,
        duration: 600,
        delay: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animatedStyle = {
    transform: [{translateY}, {scale}],
  };

  const handleSureButtonPress = () => {
    navigation.navigate('dayRoute', {selectedAddress: selectedLocation});
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        <Animated.View
          style={[
            styles.bgImgBorder,
            {
              transform: [{translateY}],
              borderBottomLeftRadius: borderRadius,
              borderBottomRightRadius: borderRadius,
            },
          ]}>
          <ImageBackground source={bgImg} style={styles.background} />
        </Animated.View>
        <Plane animatedStyle={animatedStyle} />
        <View style={styles.iconsContainer}>
          <View style={styles.iconsGrid}>
            <Animated.View
              style={[styles.rowContainer, {opacity: firstLineOpacity}]}>
              <View style={styles.IconText}>
                <Image style={styles.icon} source={peopleCountImg} />
                <View style={styles.itext}>
                  <PeopleCount />
                </View>
              </View>
              <View style={styles.IconText}>
                <Image style={styles.icon} source={themeImg} />
                <View style={styles.itext}>
                  <ThemePicker />
                </View>
              </View>
            </Animated.View>
            <Animated.View
              style={[styles.rowContainer, {opacity: secondLineOpacity}]}>
              <View style={styles.IconText}>
                <Image style={styles.icon} source={mapImg} />
                <View style={styles.itext}>
                  <PickContainer
                    onPress={() => navigation.navigate('locationSearch')}
                    text={selectedLocation}
                    imageUrl={addressIcon}
                  />
                </View>
              </View>
              <View style={styles.IconText}>
                <Image style={styles.icon} source={calendarImg} />
                <View style={styles.itext}>
                  <DatePicker />
                </View>
              </View>
            </Animated.View>
          </View>
        </View>
        {visible && (
          <View style={styles.content}>
            <Text style={styles.text}>Enjoy a magical journey</Text>
            <View style={styles.button}>
              <TouchableOpacity
                onPress={startAnimation}
                style={styles.startButton}>
                <Text style={styles.startButtonText}>Start</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {!visible && (
          <Animated.View
            style={[styles.sureButtonContainer, {opacity: secondLineOpacity}]}>
            <TouchableOpacity onPress={handleSureButtonPress}>
              <Text style={styles.sureButtonText}>One-click generation</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </SafeAreaView>
    </>
  );
};

export default AI;
