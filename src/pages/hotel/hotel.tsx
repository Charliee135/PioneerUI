import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  ScrollView,
  TouchableWithoutFeedback,
  Animated,
  TouchableOpacity,
} from 'react-native';
import {styles} from './styles/hotelStyle';
import {Icon} from '@ui-kitten/components';
import {HotelSearch} from '../../../components/HotelSearch';
import {HotelPeopleCount} from '../../../components/HotelPeopleCount';
import {HotelCanlendar} from '../../../components/HotelCanlendar';
import {HotelSearchInput} from '../../../components/HotelSearchInput';

const data = [
  {
    id: '1',
    hotelName: 'HantingHantingHantingHanting Hotel',
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    score: '4.8',
    comments: 456,
    starCount: 3,
    location: 'Beijing, China',
    price: 280,
  },
  {
    id: '2',
    hotelName: 'Hanting Hotel',
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    score: '4.8',
    comments: 222,
    starCount: 5,
    location: 'Beijing, China',
    price: 600,
  },
  {
    id: '3',
    hotelName: 'Hanting Hotel',
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    score: '4.8',
    comments: 555,
    starCount: 4,
    location: 'Beijing, China',
    price: 380,
  },
  {
    id: '4',
    hotelName: 'Hanting Hotel',
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    score: '4.8',
    comments: 555,
    starCount: 4,
    location: 'Beijing, China',
    price: 380,
  },
  {
    id: '5',
    hotelName: 'Hanting Hotel',
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    score: '4.8',
    comments: 555,
    starCount: 4,
    location: 'Beijing, China',
    price: 380,
  },
];

const HotelCard = ({item, onPress}): React.ReactElement => {
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={styles.cardContainer}>
        <Image
          source={item.hotelImg}
          resizeMode="cover"
          style={styles.hotelImg}
        />
        <View style={styles.cardContent}>
          <View style={styles.firstContainer}>
            <Text style={styles.hotelName} numberOfLines={1}>
              {item.hotelName}
            </Text>
            <Icon
              name="heart-outline"
              width={25}
              height={25}
              fill="black"
              style={{alignSelf: 'flex-end'}}
            />
          </View>
          <View style={styles.commentsContainer}>
            <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
              <Text style={{color: 'black', fontWeight: '500', fontSize: 15}}>
                {item.score}
              </Text>
              <Text style={{color: '#8F9BB3', marginLeft: 30}}>
                {item.comments}条评论
              </Text>
            </View>
            <View style={{marginLeft: 10, flexDirection: 'row'}}>
              {Array.from({length: item.starCount}).map((_, index) => (
                <Icon
                  name="star"
                  width={18}
                  height={18}
                  fill="#FFD700"
                  key={index}
                  style={{marginLeft: 2}}
                />
              ))}
            </View>
          </View>
          <View style={styles.locationContainer}>
            <Icon name="pin-outline" style={styles.icon} fill="#8F9BB3" />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
          <View style={styles.priceContainer}>
            <Text style={{fontSize: 20, fontWeight: 'bold', color: 'black'}}>
              ¥{item.price}
            </Text>
            <Text style={{color: 'black', marginLeft: 10}}>/ night</Text>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export const Hotel = ({navigation}): React.ReactElement => {
  const [peopleCountVisible, setPeopleCountVisible] = useState(false);
  const [canlendarVisible, setCanlendarVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [selectedRange, setSelectedRange] = useState(null);
  const [totalCount, setTotalCount] = useState(1);
  const slideAnim = useRef(new Animated.Value(300)).current;

  const [peopleCounts, setPeopleCounts] = useState({
    children: 0,
    adult: 1,
    elderly: 0,
    student: 0,
    room: 1,
  });

  const confirmDateSelection = range => {
    setSelectedRange(range);
    setCanlendarVisible(false);
  };

  const confirmTotalCount = (totalCount, newCounts) => {
    setPeopleCounts(newCounts);
    setTotalCount(totalCount);
    setPeopleCountVisible(false);
  };

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue:
        peopleCountVisible || canlendarVisible || searchVisible ? 0 : 300,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [peopleCountVisible, canlendarVisible, searchVisible, slideAnim]);

  return (
    <View style={styles.container}>
      <View style={styles.bgImg}>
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
        </View>
        <Text style={styles.title}>Beijing</Text>
      </View>
      <View style={styles.searchContainer}>
        <HotelSearch
          onPeopleCount={() => setPeopleCountVisible(true)}
          onCalendar={() => setCanlendarVisible(true)}
          onSearch={() => setSearchVisible(true)}
          selectedRange={selectedRange}
          totalCount={totalCount}
        />
      </View>
      <SafeAreaView style={styles.scrollContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {data.map((item, index) => {
            return (
              <HotelCard
                item={item}
                key={index}
                onPress={() => navigation.navigate('hotelDetail')}
              />
            );
          })}
        </ScrollView>
      </SafeAreaView>
      {peopleCountVisible && (
        <Animated.View
          style={[
            styles.hotelPeopleCountContainer,
            {transform: [{translateY: slideAnim}]},
          ]}>
          <HotelPeopleCount
            cancel={() => setPeopleCountVisible(false)}
            onConfirm={confirmTotalCount}
            initialCounts={peopleCounts}
          />
        </Animated.View>
      )}
      {canlendarVisible && (
        <Animated.View
          style={[
            styles.hotelPeopleCountContainer,
            {transform: [{translateY: slideAnim}]},
          ]}>
          <HotelCanlendar
            cancel={() => setCanlendarVisible(false)}
            onConfirm={confirmDateSelection}
          />
        </Animated.View>
      )}
      {searchVisible && (
        <Animated.View
          style={[
            styles.hotelPeopleCountContainer,
            {transform: [{translateY: slideAnim}]},
          ]}>
          <HotelSearchInput cancel={() => setSearchVisible(false)} />
        </Animated.View>
      )}
    </View>
  );
};
