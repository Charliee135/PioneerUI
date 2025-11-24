import React from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  FlatList,
} from 'react-native';
import {styles} from './styles/detailStyle';
import {Avatar, Icon} from '@ui-kitten/components';

const bgImg = require('../../../assets/Image/FoodImg/R.jpeg');

const recommendData = [
  {
    id: 1,
    name: '花鲷鱼',
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
  },
  {
    id: 2,
    name: '花鲷鱼',
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
  },
  {
    id: 3,
    name: '花鲷鱼',
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
  },
  {
    id: 4,
    name: '花鲷鱼',
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
  },
  {
    id: 5,
    name: '花鲷鱼',
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
  },
];

const commentData = [
  {
    id: 1,
    avatarImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    userName: 'Aaaa',
    commentTime: '2024/9/12',
    commentRating: 'Good',
    starCount: 4,
    content:
      'This is a comment, the food is not bad but not worth this price, if u want to eat really nice duck, u can come to other stores then have a try. this is a comment,this is a comment,this is a comment,this is a comment,this is a comment,this is a comment,this is a comment',
    commentImgs: [
      require('../../../assets/Image/FoodImg/R.jpeg'),
      require('../../../assets/Image/FoodImg/R.jpeg'),
      require('../../../assets/Image/FoodImg/R.jpeg'),
    ],
  },
  {
    id: 2,
    avatarImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    userName: 'Aaaa',
    commentTime: '2024/9/12',
    commentRating: 'Good',
    starCount: 4,
    content:
      'This is a comment, the food is not bad but not worth this price, if u want to eat really nice duck, u can come to other stores then have a try. this is a comment,this is a comment,this is a comment,this is a comment,this is a comment,this is a comment,this is a comment',
    commentImgs: [
      require('../../../assets/Image/FoodImg/R.jpeg'),
      require('../../../assets/Image/FoodImg/R.jpeg'),
    ],
  },
  {
    id: 3,
    avatarImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    userName: 'Aaaa',
    commentTime: '2024/9/12',
    commentRating: 'Good',
    starCount: 4,
    content:
      'This is a comment, the food is not bad but not worth this price, if u want to eat really nice duck, u can come to other stores then have a try. this is a comment,this is a comment,this is a comment,this is a comment,this is a comment,this is a comment,this is a comment',
    commentImgs: [require('../../../assets/Image/FoodImg/R.jpeg')],
  },
];

const comboData = [
  {
    id: 1,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    comboName: '超值双人烤鸭套餐',
    descrip: ['周一至周日', '免预约', '随时退'],
    price: '408',
  },
  {
    id: 2,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    comboName: '超值双人烤鸭套餐',
    descrip: ['周一至周日', '免预约', '随时退'],
    price: '408',
  },
  {
    id: 3,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    comboName: '超值双人烤鸭套餐',
    descrip: ['周一至周日', '免预约', '随时退'],
    price: '408',
  },
];

const ComboCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.comboContainer}>
      <Image source={item.foodImg} resizeMode="cover" style={styles.comboImg} />
      <View style={{marginLeft: 10}}>
        <Text style={styles.foodTitle}>{item.comboName}</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 10,
          }}>
          {item.descrip.map((text, index) => {
            return (
              <Text key={index} style={styles.detailInfoText}>
                {text}
              </Text>
            );
          })}
        </View>
        <View
          style={{marginTop: 10, flexDirection: 'row', alignItems: 'center'}}>
          <Text style={styles.priceText}>¥ {item.price}</Text>
          <View style={styles.button}>
            <Text style={styles.bookingText}>抢购</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const RecommendCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.recommendContiner}>
      <Image source={item.foodImg} style={styles.recommendImg} />
      <Text style={styles.recommendText}>{item.name}</Text>
    </View>
  );
};

const CommentsCard = ({item}): React.ReactElement => {
  return (
    <>
      <View style={{marginTop: 15}}>
        <View style={{flexDirection: 'row'}}>
          <Avatar source={bgImg} size="large" />
          <View style={styles.avatarContainer}>
            <Text style={styles.userName}>Aaaa</Text>
            <Text>2024/9/12</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 5,
            marginBottom: 5,
          }}>
          <Text style={styles.ratingText}>Good</Text>
          <Text style={[styles.ratingStars, {marginLeft: 15}]}>★★★★★</Text>
        </View>
        <Text style={{textAlign: 'justify'}}>{item.content}</Text>
        <View style={styles.imgContainer}>
          {item.commentImgs.map((img, index) => {
            return <Image source={img} key={index} style={styles.commentImg} />;
          })}
        </View>
      </View>
      <View style={styles.line} />
    </>
  );
};

const DiscoverCard = (): React.ReactElement => {
  return (
    <View style={{padding: 5, marginTop: 10}}>
      <View style={styles.discoverContainer}>
        <View style={{borderRadius: 10, overflow: 'hidden'}}>
          <ImageBackground source={bgImg} style={styles.discoverImg}>
            <View style={styles.wrapper}>
              <View style={styles.infoContainer}>
                {/* <Text style={styles.infoText}>距本店2.2km</Text> */}
                <Text style={styles.infoText}>2.2km from the store</Text>
              </View>
            </View>
          </ImageBackground>
        </View>
        <Text style={styles.discoverName}>萱苏 · 私厨</Text>
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          <Text style={[styles.ratingStars]}>★★★★★</Text>
          <Text>¥ 127 /人</Text>
        </View>
      </View>
    </View>
  );
};

export const RestaurantDetail = ({navigation}): React.ReactElement => {
  const renderItem = ({item}) => <RecommendCard item={item} />;
  const renderCommentItem = ({item}) => <CommentsCard item={item} />;
  const renderComboItem = ({item}) => <ComboCard item={item} />;
  return (
    <SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <ImageBackground
            source={bgImg}
            style={styles.bgImg}
            resizeMode="cover">
            <View style={styles.bgTop}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Icon
                  name="arrow-circle-left"
                  fill="white"
                  width={33}
                  height={33}
                  style={{marginLeft: 12}}
                />
              </TouchableOpacity>
              <View style={{flexDirection: 'row'}}>
                <Icon
                  name="star-outline"
                  fill="white"
                  width={33}
                  height={33}
                  style={{marginRight: 30}}
                />
                <Icon
                  name="share-outline"
                  fill="white"
                  width={33}
                  height={33}
                  style={{marginRight: 12}}
                />
              </View>
            </View>
          </ImageBackground>
          <View style={styles.contentContainer}>
            <View
              style={{
                flexDirection: 'row',
              }}>
              <Image source={bgImg} style={styles.avatar} />
              <View style={styles.textContainer}>
                <Text style={styles.resName}>萱苏 · 私厨</Text>
                <View style={styles.ratingContainer}>
                  <Text style={styles.rating}>4.5</Text>
                  <Text style={styles.ratingStars}>★★★★★</Text>
                  <Text style={styles.avgPrice}>177 / person</Text>
                </View>
              </View>
            </View>
            <View style={styles.line} />
            <View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text style={styles.openText}>Open</Text>
                <Text style={styles.openHourText}>10:30 -- 21:30</Text>
                <View
                  style={{
                    flexDirection: 'row',
                    marginLeft: 142,
                    marginTop: 10,
                    alignItems: 'center',
                  }}>
                  <Text style={styles.checkText}>check more</Text>
                  <Icon name="chevron-right-outline" width={20} height={20} />
                </View>
              </View>
              <View style={styles.descripContainer}>
                <Text style={styles.descripText}>private-rooms</Text>
                <Text style={styles.descripText}>paid-parking</Text>
                <Text style={styles.descripText}>bathroom</Text>
              </View>
            </View>
            <View style={styles.line} />
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={styles.locationContainer}>
                  <Text style={styles.locationText} numberOfLines={1}>
                    No. 23, Dongshishitiao, Dongcheng District8867
                  </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Icon
                    name="navigation-2-outline"
                    width={25}
                    height={25}
                    fill="grey"
                  />
                  <Icon
                    name="phone-call-outline"
                    width={23}
                    height={23}
                    fill="grey"
                    style={{marginLeft: 10}}
                  />
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: 5,
                  alignItems: 'flex-start',
                  paddingRight: 20,
                }}>
                <Icon name="pin-outline" width={22} height={22} fill="grey" />
                <Text style={styles.detailLocationText} numberOfLines={2}>
                  270m from the northwest exit of Dongsishitiao Subway Station
                  on Metro Line 2
                </Text>
              </View>
            </View>
            <View style={styles.line} />
            <View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon name="bell-outline" width={25} height={25} fill="blue" />
                <View style={{marginLeft: 10}}>
                  <Text style={styles.waitingText}>Waiting in line</Text>
                  <Text style={styles.waitingDetailText}>
                    ( There are 21 tables waiting for dining )
                  </Text>
                </View>
              </View>
            </View>
            <View style={{marginTop: 35}}>
              <Text style={styles.title}>Group buying</Text>
              <FlatList
                data={comboData}
                renderItem={renderComboItem}
                showsVerticalScrollIndicator={false}
                keyExtractor={item => item.id.toString()}
              />
            </View>
            <View style={{marginTop: 20}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.title}>Recommend</Text>
                <Icon
                  name="chevron-right-outline"
                  fill="black"
                  width={30}
                  height={30}
                />
              </View>
              <FlatList
                data={recommendData}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{marginTop: 15}}
              />
            </View>
            <View style={{marginTop: 35}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.title}>Reviews</Text>
                <Icon
                  name="chevron-right-outline"
                  fill="black"
                  width={30}
                  height={30}
                />
              </View>
              <FlatList
                data={commentData}
                renderItem={renderCommentItem}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
              />
            </View>
            <View style={{marginTop: 15}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.title}>Discover</Text>
                <Icon
                  name="chevron-right-outline"
                  fill="black"
                  width={30}
                  height={30}
                />
              </View>
              <View style={styles.discoverWrapper}>
                <DiscoverCard />
                <DiscoverCard />
                <DiscoverCard />
                <DiscoverCard />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
