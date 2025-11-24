import React from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import EZSwiper from 'react-native-ezswiper';
import {styles} from './styles/spotsStyle';
import {Icon} from '@ui-kitten/components';

const {width, height} = Dimensions.get('window');
const ticketsIcon = require('../../../assets/Icon/票据.png');

const imgUrl = [
  require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  require('../../../assets/Image/BgImg/WechatIMG3151.jpeg'),
  require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
  require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
];

const data = [
  {
    id: '1',
    title: 'Beijing',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: '2',
    title: 'Beijing',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: '3',
    title: 'Bird Nest',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: '4',
    title: 'Beijing',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: '5',
    title: 'National Museum',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
];

const commentsData = [
  {
    id: '1',
    username: '山海经',
    rating: '很棒',
    date: '2024/8/5',
    comment:
      'great great great great great great great great great great great great great',
    images: [
      require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    ],
  },
  {
    id: '2',
    username: '山海经',
    rating: '很棒',
    date: '2024/8/5',
    comment:
      'great great great great great great great great great great great great great',
    images: [
      require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    ],
  },
];

const netizenData = [
  {id: '1', name: 'Bird Nest'},
  {id: '2', name: 'Forbidden City-The Palace Museum'},
  {id: '3', name: 'Mutianyu Great Wall'},
  {id: '4', name: 'Summer Palace (Yiheyuan)'},
  {id: '5', name: 'Maliandao Tea Street'},
  {id: '6', name: 'Mutianyu Great Wall'},
];

const topChoiceData = [
  {id: '1', title: 'All'},
  {id: '2', title: 'Hottest'},
  {id: '3', title: 'With Pictures'},
  {id: '4', title: 'Chinese'},
  {id: '5', title: 'English'},
];

const renderItem = ({item}) => (
  <View style={styles.itemContainer}>
    <Image source={item.image} style={styles.image2} />
    <Text style={styles.itemTitle}>{item.title}</Text>
  </View>
);

const renderRow = index => {
  return (
    <View style={styles.swiperContent}>
      <Image source={imgUrl[index]} style={styles.image} resizeMode="cover" />
    </View>
  );
};

const CommentItem = ({item}) => (
  <View style={styles.commentContainer}>
    <View style={styles.header}>
      <Image
        source={require('../../../assets/Image/BgImg/WechatIMG3145.jpeg')}
        style={styles.avatar}
      />
      <View style={styles.userInfo}>
        <Text style={styles.username}>{item.username}</Text>
      </View>
      <Text style={styles.date}>{item.date}</Text>
    </View>
    <Text style={styles.rating}>{item.rating}</Text>
    <Text style={styles.comment}>{item.comment}</Text>
    <FlatList
      data={item.images}
      renderItem={({item}) => <Image source={item} style={styles.image3} />}
      keyExtractor={(image, index) => `${item.id}-${index}`}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.imageList}
    />
  </View>
);

const renderNetizenItem = ({item}) => (
  <View style={styles.netizenItem}>
    <Text style={styles.netizenText}>{item.name}</Text>
  </View>
);

const renderChoiceItem = ({item}) => {
  return (
    <TouchableOpacity style={styles.navItem}>
      <Text style={styles.navText}>{item.title}</Text>
    </TouchableOpacity>
  );
};

export const SpotsDetail = (): React.ReactElement => {
  return (
    <SafeAreaView style={{backgroundColor: 'white'}}>
      <ScrollView
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.swiperContainer}>
          <EZSwiper
            style={styles.swiper}
            loop
            autoPlay={true}
            width={width * 0.9}
            height={height * 0.25}
            dataSource={imgUrl}
            renderRow={(item, index) => renderRow(index)}
            autoplayTimeout={5}
          />
        </View>
        <View style={styles.guide}>
          <Text style={styles.detailText}>the Forbidden City</Text>
          <Icon
            name="person"
            width={28}
            height={28}
            style={{marginTop: 5, marginLeft: 280}}
          />
        </View>
        <View style={styles.introContainer}>
          <View style={styles.intro}>
            <View style={styles.introLeft}>
              <Icon name="clock-outline" width={25} height={25} fill="black" />
              <Text style={styles.label}>Opening hours</Text>
            </View>
            <Text style={styles.value}>09:00-17:00</Text>
          </View>
          <View style={styles.intro}>
            <Icon name="map-outline" width={25} height={25} fill="black" />
            <Text style={styles.label}>Location</Text>
            <Text
              style={[
                styles.value,
                {textDecorationLine: 'underline'},
                {color: 'black', fontWeight: '400', fontStyle: 'italic'},
              ]}
              numberOfLines={1}>
              No. 4, Jingshanqian Street, Dongcheng District, Beijing
            </Text>
          </View>
          <View style={styles.intro}>
            <Image source={ticketsIcon} style={{width: 25, height: 25}} />
            <Text style={styles.label}>Tickets</Text>
            <Text style={styles.value}>¥60</Text>
          </View>
          <View style={styles.intro}>
            <Icon name="attach-2-outline" width={25} height={25} />
            <Text style={styles.label}>Booking</Text>
            <Text
              style={[
                styles.value,
                {textDecorationLine: 'underline'},
                {color: 'black', fontWeight: '400', fontStyle: 'italic'},
              ]}>
              Click here
            </Text>
          </View>
        </View>
        <View>
          <View style={[styles.contentContainer]}>
            <Text style={styles.title}>About</Text>
            <Text style={styles.about}>
              Consisting of more than 9,000 rooms and spread over 250 acres,
              this huge palace complex was built in the 15th century and later
              extensively renovated and restored during the Qing Dynasty in the
              18th century. This palace complex is a magnificent example of
              traditional Chinese architecture and serves as a symbol of China's
              rich history and cultural heritage. Visitors from around the world
              come to marvel at the grandeur of the Forbidden City, exploring
              its vast courtyards, halls, and gardens, each with its own unique
              character and story to tell. The Forbidden City remains a must-see
              attraction for anyone interested in China's history and culture.
            </Text>
            <Icon
              name="arrow-forward"
              width={30}
              height={30}
              style={{alignSelf: 'flex-end', top: 8}}
            />
          </View>
        </View>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Relative</Text>
          <View style={styles.container}>
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
            <View style={styles.netizenContainer}>
              <Text style={styles.netizenTitle}>Netizen Recommendation</Text>
              <FlatList
                data={netizenData}
                renderItem={renderNetizenItem}
                keyExtractor={item => item.id}
                numColumns={3}
                columnWrapperStyle={styles.row}
              />
            </View>
          </View>
        </View>
        <View style={styles.contentContainer2}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text style={[styles.title]}>Comments</Text>
            <Icon
              name="chevron-right-outline"
              fill="black"
              width={30}
              height={30}
            />
          </View>
          {/* <View style={styles.navBar}>
            <FlatList
              data={topChoiceData}
              renderItem={renderChoiceItem}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          </View> */}
          <FlatList
            data={commentsData}
            renderItem={({item}) => <CommentItem item={item} />}
            keyExtractor={item => item.id}
            style={styles.commentsList}
          />
          {/* <TouchableOpacity>
            <View style={styles.checkmore}>
              <Icon name="more-horizontal-outline" width={30} height={30} />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: 'black',
                  top: 3,
                }}>
                （39）
              </Text>
            </View>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
      <View style={styles.noteContainer}>
        <View style={styles.note}>
          <Icon name="edit" width={25} height={25} fill="black" />
          <Text style={{fontSize: 18, color: 'black', marginLeft: 15}}>
            Write a review
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
