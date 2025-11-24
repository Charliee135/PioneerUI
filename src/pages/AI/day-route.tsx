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
import {styles} from './styles/dayRouteStyle';
import {daysBodyStyle} from './styles/daysBodyStyle';
import EZSwiper from 'react-native-ezswiper';
import {useSelector} from 'react-redux';
import {DateRangeRootState} from '../../store/type/dateState';
import LottieView from 'lottie-react-native';
import {DrawerContainer} from '../../../components/Drawer';
import {DayRootState} from '../../store/type/dayState';
import {BudgetSet} from '../../../components/budgetSet';
import {BudgetRootState} from '../../store/type/budgetState';

const {width, height} = Dimensions.get('window');
const bgImg = require('../../../assets/Image/BgImg/WechatIMG3151.jpeg');

interface DayCard {
  id: string;
  day: number;
  date: string;
  totalCard: number;
}

export const Header = React.memo(({day, date}: {day: number; date: string}) => (
  <View style={styles.header}>
    <View>
      <Text style={styles.titleFont}>Day {day}</Text>
    </View>
    <View style={styles.date}>
      <Text style={styles.dateFont}>{date}</Text>
    </View>
  </View>
));

export const Body = ({navigation, selectedItem, id}): React.ReactElement => {
  const hasSelectedItem = selectedItem.length > 0;
  return (
    <View style={daysBodyStyle.bodyWrapper}>
      <View style={daysBodyStyle.rowContainer}>
        <View style={[daysBodyStyle.bodyContainer, {width: 250}]}>
          <View style={daysBodyStyle.content}>
            <Icon
              name="smiling-face-outline"
              width={25}
              height={25}
              fill="black"
            />
            <Text style={daysBodyStyle.vText}>Pick your day-item</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Theme', {cardId: id})}>
          {hasSelectedItem ? (
            <Icon
              name="checkmark-circle-2"
              width={33}
              height={33}
              fill="#8BE374"
              style={daysBodyStyle.icon}
            />
          ) : (
            <Icon
              name="plus-circle"
              width={33}
              height={33}
              fill="#000000"
              style={daysBodyStyle.icon}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={daysBodyStyle.rowContainer}>
        <View style={[daysBodyStyle.bodyContainer, {width: 250}]}>
          <View style={daysBodyStyle.content}>
            <Icon name="map-outline" width={25} height={25} fill="black" />
            <Text style={daysBodyStyle.vText}>Starting point</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('startingPoint')}>
          <Icon
            name="plus-circle"
            width={33}
            height={33}
            fill="#000000"
            style={daysBodyStyle.icon}
          />
        </TouchableOpacity>
      </View>
      <View style={daysBodyStyle.localMessage}>
        <View style={daysBodyStyle.infoContainer}>
          <Text style={daysBodyStyle.infoText}>this is your own plan</Text>
          <Icon name="bulb-outline" width={22} height={22} fill="blue" />
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('plan')}>
          <View style={[daysBodyStyle.ownContainer, {width: 288}]}>
            <View style={daysBodyStyle.content}>
              <Icon name="link-2" width={25} height={25} />
              <Text style={daysBodyStyle.vText}>Add your own agenda</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const FirstBody = ({
  navigation,
  selectedItem,
  onBudget,
  selectedBudget,
  id,
}): React.ReactElement => {
  const hasSelectedItem = selectedItem.length > 0;
  return (
    <View style={styles.bodyWrapper}>
      <View style={[styles.rowContainer]}>
        <View style={[styles.bodyContainer, {width: 250}]}>
          <View style={styles.content}>
            <Icon
              name="shopping-bag-outline"
              width={25}
              height={25}
              fill="black"
            />
            <Text style={styles.vText}>Set a budget</Text>
          </View>
        </View>
        <TouchableOpacity onPress={onBudget}>
          {selectedBudget ? (
            <Icon
              name="checkmark-circle-2"
              width={33}
              height={33}
              fill="#8BE374"
              style={styles.icon}
            />
          ) : (
            <Icon
              name="plus-circle"
              width={33}
              height={33}
              fill="#000000"
              style={styles.icon}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.rowContainer}>
        <View style={[styles.bodyContainer, {width: 250}]}>
          <View style={styles.content}>
            <Icon
              name="smiling-face-outline"
              width={25}
              height={25}
              fill="black"
            />
            <Text style={styles.vText}>Pick your day-item</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Theme', {cardId: id})}>
          {hasSelectedItem ? (
            <Icon
              name="checkmark-circle-2"
              width={33}
              height={33}
              fill="#8BE374"
              style={styles.icon}
            />
          ) : (
            <Icon
              name="plus-circle"
              width={33}
              height={33}
              fill="#000000"
              style={styles.icon}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.rowContainer}>
        <View style={[styles.bodyContainer, {width: 250}]}>
          <View style={styles.content}>
            <Icon name="map-outline" width={25} height={25} fill="black" />
            <Text style={styles.vText}>Starting point</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('startingPoint')}>
          <Icon
            name="plus-circle"
            width={33}
            height={33}
            fill="#000000"
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.localMessage}>
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>this is your own plan</Text>
          <Icon name="bulb-outline" width={22} height={22} fill="blue" />
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('plan')}>
          <View style={[styles.ownContainer, {width: 288}]}>
            <View style={styles.content}>
              <Icon name="link-2" width={25} height={25} />
              <Text style={styles.vText}>Add your own agenda</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const Footer = ({navigation, day}) => (
  <View style={styles.footerContainer}>
    <TouchableOpacity
      style={styles.footerButton}
      onPress={() => navigation.navigate('detail', {dayNumber: day})}>
      <Text style={styles.buttonText}>Create</Text>
    </TouchableOpacity>
    <Icon name="refresh" width={30} height={30} fill="black" />
  </View>
);

export const LastFooter = ({navigation, day}) => (
  <View style={styles.footerContainer}>
    <View style={{flexDirection: 'row'}}>
      <TouchableOpacity
        style={styles.footerButton}
        onPress={() => navigation.navigate('detail', {dayNumber: day})}>
        <Text style={styles.buttonText}>Create</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.footerButton, {marginLeft: 15}]}
        onPress={() => navigation.navigate('detail', {dayNumber: day})}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </View>
    <Icon name="refresh" width={30} height={30} fill="black" />
  </View>
);

export const DayRoute = ({navigation, route}) => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [budgetVisible, setBudgetVidible] = useState(false);
  const [days, setDays] = useState(0);
  const slideAnim = useState(new Animated.Value(width))[0];
  const [backgroundOpacity] = useState(new Animated.Value(0));
  const [selectedLocation, setSelectedLocation] = useState('—');
  const [cards, setCards] = useState<DayCard[]>([]);
  const selectedRange = useSelector(
    (state: DateRangeRootState) => state.date.selectedRange,
  );
  const selectedBudget = useSelector(
    (state: BudgetRootState) => state.budget.budget,
  );
  const selectedItems = useSelector(
    (state: DayRootState) => state.selectedItems.selectedItems,
  );
  const slideBudgetAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.timing(slideBudgetAnim, {
      toValue: budgetVisible ? 0 : 300,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [budgetVisible, slideBudgetAnim]);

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
          {card.day === 1 ? (
            <FirstBody
              navigation={navigation}
              selectedItem={cardSelectedItems}
              onBudget={() => setBudgetVidible(true)}
              selectedBudget={selectedBudget}
              id={card.id}
            />
          ) : (
            <Body
              navigation={navigation}
              selectedItem={cardSelectedItems}
              id={card.id}
            />
          )}
          {card.day === card.totalCard ? (
            <LastFooter navigation={navigation} day={card.day} />
          ) : (
            <Footer navigation={navigation} day={card.day} />
          )}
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
        <View style={styles.topWrapper}>
          <View style={styles.topContainer}>
            <View style={styles.topText}>
              <Text style={styles.text}>{selectedLocation}</Text>
            </View>
            <View style={styles.topBottom}>
              <View style={styles.bottomLeft}>
                <Icon
                  name="calendar"
                  width={30}
                  height={30}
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
                  width={30}
                  height={30}
                  marginRight={10}
                  fill="#000000"
                />
                <Icon
                  name="more-horizontal"
                  width={30}
                  height={30}
                  fill="#000000"
                />
              </View>
            </View>
          </View>
        </View>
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
                source={require('../../../assets/Lottie/loading.json')}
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
            onHotel={() =>
              // navigation.navigate('TabNavigator', {screen: 'hotel'})
              navigation.navigate('hotel')
            }
            onRestaurant={() => navigation.navigate('restaurant')}
            onTransportation={() => null}
          />
        </Animated.View>
      )}
      {budgetVisible && (
        <Animated.View
          style={[
            styles.BudgetContainer,
            {transform: [{translateY: slideBudgetAnim}]},
          ]}>
          <BudgetSet
            onCancel={() => setBudgetVidible(false)}
            dayCount={days}
            onConfirm={() => setBudgetVidible(false)}
          />
        </Animated.View>
      )}
    </View>
  );
};
