import React, {useState} from 'react';
import {View, Text, TouchableOpacity, ImageBackground} from 'react-native';
import {Icon, Divider} from '@ui-kitten/components';
import {styles} from './styles/tripStyles';

const tripData = [
  {
    id: 1,
    img: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Beijing',
    peopleCount: 3,
    price: 3200,
  },
  {
    id: 2,
    img: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Beijing',
    peopleCount: 3,
    price: 3400,
  },
  {
    id: 3,
    img: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Beijing',
    peopleCount: 3,
    price: 3500,
  },
  {
    id: 4,
    img: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    title: 'Beijing',
    peopleCount: 3,
    price: 3200,
  },
];

const TripCard = ({item, navigation}) => {
  return (
    <TouchableOpacity
      style={styles.tripContainer}
      onPress={() => navigation.navigate('detail-route')}>
      <View style={styles.tripCoverWrapper}>
        <ImageBackground
          source={item.img}
          style={styles.tripCover}
          resizeMode="cover">
          <Text style={styles.location}>
            {item.title} ({item.peopleCount})
          </Text>
          <View style={styles.bottomRow}>
            <View>
              <View style={styles.tripRow}>
                <Icon name="pin-outline" width={22} height={22} fill="white" />
                <Text style={styles.infoText}>旅行路线</Text>
              </View>
              <View style={styles.tripRow}>
                <Icon
                  name="menu-2-outline"
                  width={22}
                  height={22}
                  fill="white"
                />
                <Text style={styles.infoText}>食宿</Text>
              </View>
            </View>
            <Text style={styles.price}>¥ {item.price}</Text>
          </View>
        </ImageBackground>
      </View>
    </TouchableOpacity>
  );
};

export const LastTrip = ({navigation}) => {
  const [onPress, setOnPress] = useState(false);
  return (
    <View>
      <TouchableOpacity onPress={() => setOnPress(!onPress)}>
        <View style={styles.choiceWrapper}>
          <View style={styles.choiceLeft}>
            <Icon name="map-outline" width={30} height={30} fill="#333" />
            <Text style={styles.title}>Last trip</Text>
          </View>
          <Icon
            name={
              onPress ? 'arrowhead-down-outline' : 'arrowhead-right-outline'
            }
            width={25}
            height={25}
            fill="#333"
          />
        </View>
        <Divider style={styles.divider} />
      </TouchableOpacity>
      {onPress && (
        <View style={{marginTop: 10}}>
          {tripData.slice(0, 3).map((item, index) => {
            return <TripCard key={index} item={item} navigation={navigation} />;
          })}
          {tripData.length > 3 && (
            <TouchableOpacity style={styles.moreContainer}>
              <Icon
                name="more-horizontal"
                width={30}
                height={30}
                fill="black"
              />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};
