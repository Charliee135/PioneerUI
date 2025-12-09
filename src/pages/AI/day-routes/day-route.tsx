import React, {useEffect, useState, useCallback, useRef} from 'react';
import {
  Text,
  View,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import {Card as UIKittenCard, Icon} from '@ui-kitten/components';
import {styles} from './dayRouteStyle';
import EZSwiper from 'react-native-ezswiper';
import {useSelector} from 'react-redux';
import {DateRangeRootState} from '../../../store/type/dateState';
import LottieView from 'lottie-react-native';
import {DrawerContainer} from '../../../../components/Drawer';
import {DayRootState} from '../../../store/type/dayState';
import {BudgetSet} from '../../../../components/budgetSet';
import {BudgetRootState} from '../../../store/type/budgetState';
import {Body} from './components/Body';
import {Footer} from './components/Footer';
import {Header} from './components/Header';

const {width, height} = Dimensions.get('window');
const bgImg = require('../../../../assets/Image/BgImg/WechatIMG3151.jpeg');

interface DayCard {
  id: string;
  day: number;
  date: string;
  totalCard: number;
}

export const DayRoute = ({navigation, route}) => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [budgetVisible, setBudgetVidible] = useState(false);
  const [days, setDays] = useState(0);
  const slideAnim = useState(new Animated.Value(width))[0];
  const [backgroundOpacity] = useState(new Animated.Value(0));
  const [budgetBackgroundOpacity] = useState(new Animated.Value(0));
  const [selectedLocation, setSelectedLocation] = useState('—');
  const [cards, setCards] = useState<DayCard[]>([]);
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );
  const selectedBudget = useSelector(
    (state: BudgetRootState) => state.budget.budget,
  );
  const selectedCurrency = useSelector(
    (state: BudgetRootState) => state.budget.currency,
  );
  const selectedItems = useSelector(
    (state: DayRootState) => state.selectedItems.selectedItems,
  );
  const slideBudgetAnim = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    if (budgetVisible) {
      setBudgetVidible(true);
      Animated.parallel([
        Animated.spring(slideBudgetAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(budgetBackgroundOpacity, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(slideBudgetAnim, {
          toValue: height,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.timing(budgetBackgroundOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => setBudgetVidible(false));
    }
  }, [budgetVisible, slideBudgetAnim, budgetBackgroundOpacity]);

  const formatDate = useCallback((date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
    });
  }, []);

  const calculateDays = useCallback(() => {
    if (selectedRange && selectedRange.startDate && selectedRange.endDate) {
      const start = new Date(selectedRange.startDate);
      const end = new Date(selectedRange.endDate);
      const days =
        Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) +
        1;

      return Array.from({length: days}, (_, i) => {
        const currentDate = new Date(start);
        currentDate.setDate(currentDate.getDate() + i);

        return {
          id: `${i + 1}`,
          day: i + 1,
          date: formatDate(currentDate),
          totalCard: days,
        };
      });
    }
    return [];
  }, [selectedRange, formatDate]);

  useEffect(() => {
    if (route.params?.selectedAddress) {
      setSelectedLocation(route.params.selectedAddress);
    }
  }, [route.params?.selectedAddress]);

  useEffect(() => {
    const generatedCards = calculateDays();
    setCards(generatedCards);
    setDays(generatedCards[generatedCards.length - 1].totalCard);
    console.log('Generated cards:', generatedCards);
  }, [calculateDays]);

  const renderRow = (card: DayCard) => {
    const cardSelectedItems = selectedItems[card.id] || [];
    return (
      <View style={styles.cardContainer}>
        <UIKittenCard style={styles.cardContent}>
          <Header day={card.day} date={card.date} />
          <Body
            navigation={navigation}
            selectedItem={cardSelectedItems}
            id={card.id}
            {...(card.day === 1 && {
              onBudget: () => setBudgetVidible(true),
              selectedBudget: selectedBudget,
              selectedCurrency: selectedCurrency,
            })}
            day={card.day}
          />
          {/* 统一使用 Footer 组件，最后一天传入 isLastDay */}
          <Footer
            navigation={navigation}
            day={card.day}
            cardId={card.id}
            isLastDay={card.day === card.totalCard}
          />
        </UIKittenCard>
      </View>
    );
  };

  const toggleDrawer = () => {
    if (drawerVisible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: width,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => setDrawerVisible(false));
    } else {
      setDrawerVisible(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundOpacity, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  // 处理向下滑动关闭预算弹窗
  const handleBudgetSwipeDown = () => {
    setBudgetVidible(false);
  };

  const TopContainer = () => {
    return (
      <View style={styles.topWrapper}>
        <View style={styles.topContainer}>
          <View style={styles.topText}>
            <Text style={styles.text}>{selectedLocation}</Text>
          </View>
          <View style={styles.topBottom}>
            <View style={styles.bottomLeft}>
              <Icon
                name="calendar"
                width={25}
                height={25}
                marginRight={12}
                fill="#000000"
              />
              <Text>
                {selectedRange && selectedRange.endDate
                  ? `${formatDate(selectedRange.startDate)} - ${formatDate(
                      selectedRange.endDate,
                    )}`
                  : '—'}
              </Text>
            </View>
            <View style={styles.bottomRight}>
              <Icon
                name="share"
                width={25}
                height={25}
                marginRight={30}
                fill="#000000"
              />
              <Icon
                name="more-horizontal"
                width={25}
                height={25}
                fill="#000000"
              />
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={bgImg} style={styles.bgImg} resizeMode="cover">
        <View style={styles.menu}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-circle-left"
              width={33}
              height={33}
              fill="white"
              style={{marginLeft: 12}}
            />
          </TouchableOpacity>
          <View style={styles.menuRight}>
            <TouchableOpacity onPress={toggleDrawer}>
              <Icon
                name="menu-2"
                width={33}
                height={33}
                fill="white"
                style={{marginRight: 30}}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('TabNavigator', {screen: 'home'})
              }>
              <Icon
                name="home"
                width={33}
                height={33}
                fill="white"
                style={{marginRight: 12}}
              />
            </TouchableOpacity>
          </View>
        </View>
        <TopContainer />
      </ImageBackground>
      <View>
        {selectedRange && selectedRange.startDate && selectedRange.endDate ? (
          <EZSwiper
            style={styles.swiper}
            loop={false}
            autoplay={false}
            dataSource={cards}
            width={width}
            height={height * 0.6}
            renderRow={renderRow}
            cardParams={{
              cardSide: width * 0.8,
              cardSmallSide: height * 0.6 * 0.867,
              cardSpace: width * 0.1 * 0.2,
            }}
          />
        ) : (
          <View style={styles.noDataImgContainer}>
            <View style={styles.noDataContent}>
              <LottieView
                source={require('../../../../assets/Lottie/loading.json')}
                style={{width: 150, height: 150}}
                autoPlay
                loop
              />
              <Text style={styles.noDataText}>No data...</Text>
            </View>
          </View>
        )}
      </View>

      {drawerVisible && (
        <TouchableWithoutFeedback onPress={toggleDrawer}>
          <Animated.View
            style={[styles.background, {opacity: backgroundOpacity}]}
          />
        </TouchableWithoutFeedback>
      )}
      {drawerVisible && (
        <Animated.View
          style={[styles.drawer, {transform: [{translateX: slideAnim}]}]}>
          <DrawerContainer
            onHotel={() => navigation.navigate('hotel')}
            onRestaurant={() => navigation.navigate('restaurant')}
            onTransportation={() => null}
          />
        </Animated.View>
      )}
      {budgetVisible && (
        <>
          <TouchableWithoutFeedback onPress={() => setBudgetVidible(false)}>
            <Animated.View
              style={[
                styles.budgetBackground,
                {opacity: budgetBackgroundOpacity},
              ]}
            />
          </TouchableWithoutFeedback>
          <View style={styles.BudgetContainer}>
            <BudgetSet
              onCancel={() => setBudgetVidible(false)}
              dayCount={days}
              onConfirm={() => setBudgetVidible(false)}
              translateY={slideBudgetAnim}
              onSwipeDown={handleBudgetSwipeDown}
            />
          </View>
        </>
      )}
    </View>
  );
};
