import React, {useEffect, useRef, useState} from 'react';
import {
  ImageBackground,
  Text,
  TouchableWithoutFeedback,
  View,
  Image,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles/homeStyle';
import {Avatar, Icon, Input} from '@ui-kitten/components';

const bgImg = require('../../../assets/Image/BgImg/WechatIMG3598.jpeg');
const {width} = Dimensions.get('window');

const userData = [
  {
    id: 1,
    img: require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    name: 'Aaaaa',
    requirements: 'Find someone who want to go Australia',
  },
  {
    id: 2,
    img: require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    name: 'Aaaaa',
    requirements: 'Find someone who want to go Australia',
  },
  {
    id: 3,
    img: require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    name: 'Aaaaa',
    requirements: 'Find someone who want to go Australia',
  },
  {
    id: 4,
    img: require('../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    name: 'Aaaaa',
    requirements: 'Find someone who want to go Australia',
  },
];

const cityData = [
  {
    id: 1,
    img: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    title: 'Chengdu',
    desc: "Panda's hometown",
  },
  {
    id: 2,
    img: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    title: 'Chengdu',
    desc: "Panda's hometown",
  },
  {
    id: 3,
    img: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    title: 'Chengdu',
    desc: "Panda's hometown",
  },
  {
    id: 4,
    img: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    title: 'Chengdu',
    desc: "Panda's hometown",
  },
];

const advertiseData = [
  {
    id: 1,
    img: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
  },
  {
    id: 2,
    img: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: 3,
    img: require('../../../assets/Image/BgImg/WechatIMG3152.jpeg'),
  },
  {
    id: 4,
    img: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
];

const postData = [
  {
    id: 1,
    postTitle: 'Welcome to Chengdu~This is a tour guide',
    postContent:
      'Chengdu is a very beautiful city and its also a wonderful living place so let me introduce this place to u',
    postAvatar: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    postName: 'Aaaaa',
  },
  {
    id: 2,
    postTitle: 'Welcome to Chengdu~This is a tour guide',
    postContent:
      'Chengdu is a very beautiful city and its also a wonderful living place so let me introduce this place to u',
    postAvatar: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    postName: 'Aaaaa',
  },
  {
    id: 3,
    postTitle: 'Welcome to Chengdu~This is a tour guide',
    postContent:
      'Chengdu is a very beautiful city and its also a wonderful living place so let me introduce this place to u',
    postAvatar: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    postName: 'Aaaaa',
  },
];

const ContinueCard = () => {
  return (
    <View style={styles.continueCardContainer}>
      <Image source={bgImg} style={styles.img} resizeMode="cover" />
      <View
        style={{
          justifyContent: 'space-between',
          flex: 1,
          alignItems: 'center',
        }}>
        <Text style={styles.cardTitle}>Beijing</Text>
        <View
          style={{
            flexDirection: 'row',
          }}>
          <View
            style={{
              flexDirection: 'row',
              marginRight: 10,
              alignItems: 'center',
            }}>
            <Icon name="calendar" width={26} height={26} />
            <Text style={{marginLeft: 5}}>9/11 - 9/18</Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              marginLeft: 20,
              alignItems: 'center',
            }}>
            <Icon name="people" width={26} height={26} />
            <Text style={{marginLeft: 5}}>3</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const PartnerCard = ({item}) => {
  return (
    <>
      <TouchableOpacity style={styles.avatarContainer}>
        <Avatar source={item.img} />
        <Text style={{color: 'black', fontSize: 16, fontWeight: '500'}}>
          {item.name}
        </Text>
        <Text
          style={{fontSize: 14, textAlign: 'center', marginTop: 5}}
          numberOfLines={2}>
          {item.requirements}
        </Text>
      </TouchableOpacity>
    </>
  );
};

const RecommendCard = () => {
  return (
    <View style={styles.recommendCard}>
      <ImageBackground
        source={bgImg}
        style={styles.recommendCardImg}
        resizeMode="cover">
        <View style={{marginTop: 170, alignItems: 'center'}}>
          <View style={styles.recommendContainer}>
            <Text style={{fontSize: 16}}>9月去哪儿～</Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const CityCard = ({item}) => {
  return (
    <View style={styles.cityCard}>
      <Image source={item.img} style={styles.cityImg} />
      <Text style={styles.cityTitle}>{item.title}</Text>
      <Text style={styles.cityDesc} numberOfLines={1}>
        {item.desc}
      </Text>
    </View>
  );
};

const PostCard = ({item}) => {
  return (
    <View style={styles.postContainer}>
      <Image source={bgImg} style={styles.postImg} resizeMode="cover" />
      <Text numberOfLines={2} style={styles.postTitle}>
        {item.postTitle}
      </Text>
      <Text numberOfLines={2} style={styles.postContent}>
        {item.postContent}
      </Text>
      <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 8}}>
        <Avatar source={item.postAvatar} width={25} height={25} />
        <Text style={styles.postName}>{item.postName}</Text>
      </View>
    </View>
  );
};

const Advertise = ({item}) => {
  return (
    <View>
      <Image source={item.img} style={styles.advertiseImg} resizeMode="cover" />
    </View>
  );
};

const MorePartnerCard = ({navigation}) => {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Partner')}
      style={[
        styles.avatarContainer,
        {alignItems: 'center', justifyContent: 'center'},
      ]}>
      <Text style={{fontSize: 30, fontWeight: 'bold'}}>...</Text>
    </TouchableOpacity>
  );
};

export const Home = ({navigation}): React.ReactElement => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<any> | null>(null);
  const renderItem = ({item}) => <PartnerCard item={item} />;
  const advertiseRenderItem = ({item}) => {
    return <Advertise item={item} />;
  };
  const postRenderItem = ({item}) => {
    return <PostCard item={item} />;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= advertiseData.length) {
        nextIndex = 0;
      }
      flatListRef.current?.scrollToIndex({index: nextIndex});
      setCurrentIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <SafeAreaView
      style={{
        flexDirection: 'column',
        backgroundColor: 'white',
        flex: 1,
      }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <ImageBackground
            source={bgImg}
            style={styles.bgImg}
            resizeMode="cover">
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 12,
              }}>
              <TouchableWithoutFeedback>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Icon
                    name="pin-outline"
                    width={28}
                    height={28}
                    fill="white"
                    style={{marginLeft: 12}}
                  />
                  <Text style={styles.location}>Beijing</Text>
                </View>
              </TouchableWithoutFeedback>
              <View style={{flexDirection: 'row'}}>
                <Icon
                  name="message-circle-outline"
                  fill="white"
                  style={[{marginRight: 30}, styles.icon]}
                />
                <Icon
                  name="person-outline"
                  fill="white"
                  style={[{marginRight: 12}, styles.icon]}
                />
              </View>
            </View>
            <View style={styles.topWrapper}>
              <Input
                style={styles.input}
                accessoryLeft={<Icon name="search-outline" />}
                placeholder="Where you want to go..."
              />
            </View>
          </ImageBackground>
          <View style={styles.Container}>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  marginBottom: 15,
                  marginTop: 15,
                }}>
                <Text style={styles.titleText}>Continue planning</Text>
                <Icon
                  name="chevron-right-outline"
                  width={30}
                  height={30}
                  style={{marginRight: 10}}
                />
              </View>
              <View style={{alignItems: 'center'}}>
                <ContinueCard />
              </View>
            </View>
            <View style={{justifyContent: 'space-around', marginTop: 20}}>
              <Text style={[styles.titleText, {marginBottom: 15}]}>
                Finding a partner
              </Text>
              <FlatList
                data={userData}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.flatListContent}
                ListFooterComponent={
                  <MorePartnerCard navigation={navigation} />
                }
              />
            </View>
            <View style={{marginTop: 35, marginBottom: 30, marginVertical: 20}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 15,
                }}>
                <Text style={[styles.titleText]}>Hot cities</Text>
                <Icon
                  name="chevron-right-outline"
                  width={30}
                  height={30}
                  style={{marginRight: 10}}
                />
              </View>
              <View style={styles.cityCardContainer}>
                <View style={styles.leftCard}>
                  <RecommendCard />
                </View>
                <View style={styles.rightCards}>
                  <FlatList
                    data={cityData}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({item}) => <CityCard item={item} />}
                    numColumns={2}
                    // scrollEnabled={false}
                  />
                </View>
              </View>
            </View>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 20,
                marginBottom: 15,
              }}>
              <FlatList
                ref={flatListRef}
                data={advertiseData}
                renderItem={advertiseRenderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => index.toString()}
                onMomentumScrollEnd={event => {
                  const index = Math.floor(
                    event.nativeEvent.contentOffset.x / width,
                  );
                  setCurrentIndex(index);
                }}
              />
            </View>
            <View
              style={{marginTop: 20, marginBottom: 110, marginVertical: 20}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 15,
                }}>
                <Text style={[styles.titleText, {marginBottom: 15}]}>
                  Popular posts
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('socialPost')}>
                  <Icon
                    name="chevron-right-outline"
                    width={30}
                    height={30}
                    style={{marginRight: 10}}
                  />
                </TouchableOpacity>
              </View>
              <FlatList
                data={postData}
                renderItem={postRenderItem}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                // style={{width:}}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
