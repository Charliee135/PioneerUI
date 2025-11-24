import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Animated,
  Dimensions,
  NativeScrollEvent,
} from 'react-native';
import {styles} from './styles/hotelDetailStyle';
import {Icon} from '@ui-kitten/components';

const {height} = Dimensions.get('window');
const hotelImg = require('../../../assets/Image/BgImg/WechatIMG3145.jpeg');
const checkIcon = require('../../../assets/Icon/square_check.png');
const petIcon = require('../../../assets/Icon/宠物.png');

const data = [
  {
    id: 1,
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    hotelName: 'King-size room',
    hotelDescrip: '2 people · 15m²',
    cancelDescrip:
      'No breakfast · Free cancellation within 30 minutes of order confirmation',
    price: 573,
  },
  {
    id: 1,
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    hotelName: 'King-size room',
    hotelDescrip: '2 people · 15m²',
    cancelDescrip:
      'No breakfast · Free cancellation within 30 minutes of order confirmation',
    price: 573,
  },
  {
    id: 1,
    hotelImg: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    hotelName: 'King-size room',
    hotelDescrip: '2 people · 15m²',
    cancelDescrip:
      'No breakfast · Free cancellation within 30 minutes of order confirmation',
    price: 573,
  },
];

const serviceData = [
  {
    id: 1,
    serviceTitle: 'WI-FI',
  },
  {
    id: 2,
    serviceTitle: 'No smoking',
  },
  {
    id: 3,
    serviceTitle: 'Dry cleaning',
  },
  {
    id: 4,
    serviceTitle: 'Safe',
  },
  {
    id: 5,
    serviceTitle: 'WI-FI',
  },
];

const ratingData = [
  {
    id: 1,
    label: 'Hotel hygine',
    percentage: 60,
    value: 4.6,
  },
  {
    id: 2,
    label: 'Hotel hygine',
    percentage: 60,
    value: 4.6,
  },
  {
    id: 3,
    label: 'Hotel hygine',
    percentage: 20,
    value: 4.6,
  },
  {
    id: 4,
    label: 'Hotel hygine',
    percentage: 80,
    value: 4.6,
  },
  {
    id: 5,
    label: 'Hotel hygine',
    percentage: 40,
    value: 4.6,
  },
];

const commentsData = [
  {
    id: 1,
    userName: 'Charlie',
    userAvater: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    checkInTime: '2024/08',
    reviewTime: '2024/09/18',
    rateScore: '4.8',
    rateLevel: 'Great',
    comments:
      'This is a test for the comment and i really dont know what should i say to express my tiredness thanks to the god can you help me to finish this project im begging you please',
  },
  {
    id: 2,
    userName: 'Charlie',
    userAvater: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    checkInTime: '2024/08',
    reviewTime: '2024/09/18',
    rateScore: '4.8',
    rateLevel: 'Great',
    comments:
      'This is a test for the comment and i really dont know what should i say to express my tiredness thanks to the god can you help me to finish this project im begging you please',
  },
  {
    id: 3,
    userName: 'Charlie',
    userAvater: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    checkInTime: '2024/08',
    reviewTime: '2024/09/18',
    rateScore: '4.8',
    rateLevel: 'Great',
    comments:
      'This is a test for the comment and i really dont know what should i say to express my tiredness thanks to the god can you help me to finish this project im begging you please',
  },
];

const recommendData = [
  {
    id: 1,
    info: "3.5 km from Bird's Nest",
  },
  {
    id: 2,
    info: "3.5 km from Bird's Nest",
  },
  {
    id: 3,
    info: "3.5 km from Bird's Nest",
  },
];

const policyData = [
  {
    id: 1,
    checkinTime: '14:00',
    checkoutTime: '12:00',
    section: [
      {
        iconName: 'person',
        iconTitle: 'Children',
        policyDescription: 'This hotel can accommodate children',
      },
      {
        iconName: 'person',
        iconTitle: 'Pet',
        policyDescription: 'This hotel is pet friendly',
      },
    ],
    bedFreeOption:
      'Children 4 years old and under can stay in an extra bed for free.',
    bedPayOption:
      'Children aged 17 and below can use an extra bed (additional fee of RMB 50)',
  },
];

const HotelCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardContent}>
        <View style={styles.hotelImg}>
          <Image source={item.hotelImg} style={styles.image} />
        </View>
        <View style={styles.roomInfo}>
          <Text style={styles.roomTypeText}>{item.hotelName}</Text>
          <Text style={styles.roomDetailsText}>{item.hotelDescrip}</Text>
          <Text style={styles.freeCancellationText}>{item.cancelDescrip}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>{item.price}</Text>
            <Text style={styles.bookingButton}>订</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const HotelService = ({item}): React.ReactElement => {
  return (
    <View style={styles.serviceContainer}>
      <Image source={checkIcon} style={styles.checkIcon} />
      <Text style={{fontSize: 15, fontWeight: '500', color: 'black'}}>
        {item.serviceTitle}
      </Text>
    </View>
  );
};

const CommentCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.commentContainer}>
      <View style={styles.avaterContainer}>
        <Image source={item.userAvater} style={styles.avater} />
        <Text style={styles.nameText}>{item.userName}</Text>
      </View>
      <View style={styles.timeContainer}>
        <View style={styles.timeContainerLeft}>
          <Text style={styles.timeText}>Check-in time:</Text>
          <Text style={[styles.timeText, {marginLeft: 10}]}>
            {item.checkInTime}
          </Text>
        </View>
        <Text style={styles.timeText}>{item.reviewTime}</Text>
      </View>
      <View style={styles.ratingContent}>
        <Text style={styles.rateText}>{item.rateScore}</Text>
        <Text style={[styles.rateText, {marginLeft: 10}]}>
          {item.rateLevel}
        </Text>
      </View>
      <Text style={styles.commentsText} numberOfLines={4}>
        {item.comments}
      </Text>
    </View>
  );
};

const HotelPolicy = ({item}): React.ReactElement => {
  return (
    <View>
      <View style={styles.policyRow}>
        <View style={styles.policyItem}>
          <Text style={styles.policyTitle}>Earliest check-in time</Text>
          <Text style={styles.policyTime}>{item.checkinTime}</Text>
        </View>
        <View style={styles.policyItem}>
          <Text style={styles.policyTitle}>Latest check-out time</Text>
          <Text style={styles.policyTime}>{item.checkoutTime}</Text>
        </View>
      </View>
      {item.section.map((etem, index) => (
        <View style={styles.policySection} key={index}>
          <View style={styles.policyIconText}>
            <Icon name={etem.iconName} width={24} height={24} />
            <Text style={styles.policySubtitle}>{etem.iconTitle}</Text>
          </View>
          <Text style={styles.policyDescription}>{etem.policyDescription}</Text>
        </View>
      ))}
      <View style={styles.policySection}>
        <View style={styles.policyIconText}>
          <Icon name="person-add" width={24} height={24} />
          <Text style={styles.policySubtitle}>Extra bed</Text>
        </View>
        <View style={styles.bedOption}>
          <Text style={styles.bedLabel}>Free</Text>
          <Text style={styles.bedDescription}>{item.bedFreeOption}</Text>
        </View>
        <View style={styles.bedOption}>
          <Text style={styles.bedLabelPaid}>Pay</Text>
          <Text style={styles.bedDescription}>{item.bedPayOption}</Text>
        </View>
      </View>
    </View>
  );
};

const MapCard = (): React.ReactElement => {
  return (
    <View style={styles.mapContainer}>
      <Image source={hotelImg} style={styles.mapBg} />
      {recommendData.map((item, index) => {
        return (
          <View style={styles.recommendContainer} key={index}>
            <View style={styles.recommendContainerLeft}>
              <Icon name="navigation" width={20} height={20} fill="grey" />
              <Text style={styles.locationText} numberOfLines={1}>
                {item.info}
              </Text>
            </View>
            <Icon name="chevron-right" width={30} height={30} fill="grey" />
          </View>
        );
      })}
    </View>
  );
};

export const HotelDetail = ({navigation}): React.ReactElement => {
  const [showNavBar, setShowNavBar] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: {nativeEvent: NativeScrollEvent}) => {
    const scrollPosition = event.nativeEvent.contentOffset.y;
    if (scrollPosition > height * 0.3) {
      setShowNavBar(true);
    } else {
      setShowNavBar(false);
    }
  };
  const scrollToSection = (sectionY: number) => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({y: sectionY, animated: true});
    }
  };

  const sections = {
    price: 350,
    reviews: 1090,
    location: 2250,
    policy: 3000,
  };

  return (
    <SafeAreaView style={styles.container}>
      {showNavBar && (
        <View style={styles.navBar}>
          <Text
            onPress={() => scrollToSection(sections.price)}
            style={styles.navbarText}>
            Availability
          </Text>
          <Text
            onPress={() => scrollToSection(sections.reviews)}
            style={styles.navbarText}>
            Reviews
          </Text>
          <Text
            onPress={() => scrollToSection(sections.location)}
            style={styles.navbarText}>
            Location
          </Text>
          <Text
            onPress={() => scrollToSection(sections.policy)}
            style={styles.navbarText}>
            Policy
          </Text>
        </View>
      )}
      <ScrollView
        // ref={scrollViewRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}>
        <ImageBackground source={hotelImg} style={styles.bgImg}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-circle-left-outline"
                width={33}
                height={33}
                fill="white"
                style={{marginLeft: 12, marginTop: 12}}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{flexDirection: 'row', marginTop: 12, marginRight: 12}}>
              <Icon name="heart-outline" width={33} height={33} fill="white" />
              <Icon
                name="share-outline"
                width={33}
                height={33}
                fill="white"
                style={{marginLeft: 30}}
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>
        <View style={styles.contentContainer}>
          <Text style={styles.hotelTitle}>Hanting Hotel</Text>
          <View style={styles.editFirstContainer}>
            <Icon name="calendar" width={25} height={25} />
            <Text style={[styles.editText, {marginRight: 25}]}>
              9/11 - 9/13
            </Text>
            <Icon name="people" width={25} height={25} />
            <Text style={[styles.editText, {marginRight: 25}]}>4</Text>
            <Icon name="edit-2" width={28} height={28} fill="blue" />
          </View>
          <View style={styles.editContainer}>
            <View style={styles.editContent}>
              <View style={styles.editContentLeft}>
                <Text style={styles.ratingText}>4.8</Text>
                <Text style={styles.ratingText}>Great</Text>
              </View>
              <View style={styles.starContainer}>
                <Icon name="star" width={20} height={20} fill="#FFD700" />
                <Icon name="star" width={20} height={20} fill="#FFD700" />
                <Icon name="star" width={20} height={20} fill="#FFD700" />
                <Icon name="star" width={20} height={20} fill="#FFD700" />
                <Icon name="star" width={20} height={20} fill="#FFD700" />
              </View>
            </View>
          </View>
          <View style={styles.editContainer}>
            <View style={styles.locationContainer}>
              <View style={[styles.editContent]}>
                <Icon name="pin" width={25} height={25} />
                <View style={{width: 300}}>
                  <Text numberOfLines={1} style={styles.addressText}>
                    22222222222222222222222222222222222222222222222222222
                  </Text>
                </View>
              </View>
              <Icon
                name="navigation-2"
                width={22}
                height={22}
                style={{marginRight: 20}}
              />
            </View>
          </View>
        </View>
        <View style={{marginTop: 20}}>
          {data.map((item, index) => {
            return <HotelCard key={index} item={item} />;
          })}
        </View>
        <View style={styles.servContainer}>
          <Text
            style={[
              styles.serviceTitle,
              {marginHorizontal: 15, marginBottom: 20},
            ]}>
            Hotel Amenities
          </Text>
          <View style={styles.servContent}>
            {serviceData.map((item, index) => {
              return <HotelService item={item} key={index} />;
            })}
          </View>
        </View>
        <View style={{marginHorizontal: 15, marginTop: 15}}>
          <Text style={styles.serviceTitle}>Hotel Reviews</Text>
          <View style={styles.ratingContainer}>
            <View style={styles.ratingHeader}>
              <Text style={styles.ratingScore}>4.5</Text>
              <Text style={styles.ratingInfo}>Great</Text>
              <Text style={styles.ratingCount}>(1,666)</Text>
            </View>
            <View style={styles.ratingBars}>
              {ratingData.map((item, index) => (
                <View key={index} style={styles.ratingRow}>
                  <View style={styles.ratingLabelContainer}>
                    <Text style={styles.ratingValue}>{item.value}</Text>
                    <Text style={styles.ratingLabel}>{item.label}</Text>
                  </View>
                  <View style={styles.ratingBarBackground}>
                    <View
                      style={[
                        styles.ratingBarFill,
                        {width: `${item.percentage}%`},
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
        <View style={{alignItems: 'center'}}>
          {commentsData.map((item, index) => {
            return <CommentCard item={item} key={index} />;
          })}
          <Text style={styles.checkMore}>Check more</Text>
        </View>
        <View>
          <Text style={[styles.serviceTitle, {marginHorizontal: 15}]}>
            Hotel location
          </Text>
          <View style={{alignItems: 'center'}}>
            <MapCard />
          </View>
        </View>
        <View style={styles.policyContainer}>
          <Text style={styles.serviceTitle}>Hotel policy</Text>
          {policyData.map((item, index) => {
            return <HotelPolicy item={item} key={index} />;
          })}
          <Text style={styles.viewAllText}>Check more</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
