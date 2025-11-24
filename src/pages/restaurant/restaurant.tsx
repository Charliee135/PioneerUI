import {Icon, Input} from '@ui-kitten/components';
import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  SafeAreaView,
  ScrollView,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import {styles} from './styles/restaurantStyle';

const foodImg = require('../../../assets/Image/FoodImg/R.jpeg');

const recommendData = [
  {
    id: 1,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    title: 'Hotpot',
  },
  {
    id: 2,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    title: 'Hotpot',
  },
  {
    id: 3,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    title: 'Hotpot',
  },
  {
    id: 4,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    title: 'Hotpot',
  },
  {
    id: 5,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    title: 'Hotpot',
  },
  {
    id: 6,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    title: 'Hotpot',
  },
];

const foodData = [
  {
    id: 1,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    restaurantName: '萱苏 · 私厨',
    startCount: 3,
    rating: '4.9',
    commentsNumber: 1186,
    avgPrice: 317,
    foodInpressions: ['私房菜', '老闽行', '交大师大美食'],
    foodDescrip: '一家有内涵, 有情怀, 有好味道的私房菜',
    discountLabel: 80,
    discountContent: '100元代金券',
    foodRecommendPrice: 698,
    foodRecommendContent: '甄选双人套餐',
  },
  {
    id: 2,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    restaurantName: '萱苏 · 私厨',
    startCount: 3,
    rating: '4.9',
    commentsNumber: 1186,
    avgPrice: 317,
    foodInpressions: ['私房菜', '老闽行', '交大师大美食'],
    foodDescrip: '一家有内涵, 有情怀, 有好味道的私房菜',
    discountLabel: 80,
    discountContent: '100元代金券',
    foodRecommendPrice: 698,
    foodRecommendContent: '甄选双人套餐',
  },
  {
    id: 3,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    restaurantName: '萱苏 · 私厨',
    startCount: 3,
    rating: '4.9',
    commentsNumber: 1186,
    avgPrice: 317,
    foodInpressions: ['私房菜', '老闽行', '交大师大美食'],
    foodDescrip: '一家有内涵, 有情怀, 有好味道的私房菜',
    discountLabel: 80,
    discountContent: '100元代金券',
    foodRecommendPrice: 698,
    foodRecommendContent: '甄选双人套餐',
  },
  {
    id: 4,
    foodImg: require('../../../assets/Image/FoodImg/R.jpeg'),
    restaurantName: '萱苏 · 私厨',
    startCount: 3,
    rating: '4.9',
    commentsNumber: 1186,
    avgPrice: 317,
    foodInpressions: ['私房菜', '老闽行', '交大师大美食'],
    foodDescrip: '一家有内涵, 有情怀, 有好味道的私房菜',
    discountLabel: 80,
    discountContent: '100元代金券',
    foodRecommendPrice: 698,
    foodRecommendContent: '甄选双人套餐',
  },
];

const RecommendCard = ({item}): React.ReactElement => {
  return (
    <View style={styles.recommendContainer}>
      <Image source={item.foodImg} resizeMode="cover" style={styles.foodImg} />
      <Text style={styles.recommendText}>{item.title}</Text>
    </View>
  );
};

const FileterView = ({item}): React.ReactElement => {
  return (
    <View style={styles.filterContainer}>
      <Text style={styles.filterText}>{item}</Text>
      <Icon
        name="arrow-down"
        width={15}
        height={15}
        fill="#8a8a8a"
        style={{marginLeft: 5}}
      />
    </View>
  );
};

const FoodCard = ({item, navigation}): React.ReactElement => {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('restaurantDetail')}
      style={styles.foodContainer}>
      <Image source={item.foodImg} resizeMode="cover" style={styles.bgImg} />
      <View style={styles.foodContent}>
        <View>
          <Text style={styles.foodTitle}>{item.restaurantName}</Text>
          <View style={styles.ratingWrapper}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.ratingStars}>★★★★★</Text>
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.commentText}>{item.commentsNumber}条</Text>
              <Text> </Text>
              <Text style={styles.commentText}> ¥{item.avgPrice}/人</Text>
            </View>
          </View>
        </View>
        <View style={styles.tagsWrapper}>
          {item.foodInpressions.map((comment, index) => {
            return (
              <Text style={styles.tagText} key={index}>
                {comment}
              </Text>
            );
          })}
        </View>
        <Text style={styles.description}>"{item.foodDescrip}"</Text>
        <View style={styles.discountWrapper}>
          <Icon name="gift-outline" width={20} height={20} fill="orange" />
          <Text style={styles.discountLabel}>¥{item.discountLabel}</Text>
          <Text style={styles.discountText}>{item.discountContent}</Text>
        </View>
        <View style={styles.discountWrapper}>
          <Icon name="gift-outline" width={20} height={20} fill="orange" />
          <Text style={styles.discountLabel}>¥{item.foodRecommendPrice}</Text>
          <Text style={styles.discountText}>{item.foodRecommendContent}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const Restaurant = ({navigation}): React.ReactElement => {
  const renderItem = ({item}) => <RecommendCard item={item} />;
  return (
    <View style={styles.container}>
      <View style={styles.topWrapper}>
        <View style={styles.menu}>
          <View style={styles.menuLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-back-outline"
                width={33}
                height={33}
                fill="black"
                style={{marginLeft: 12}}
              />
            </TouchableOpacity>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 5,
              }}>
              <Icon
                name="pin-outline"
                width={26}
                height={26}
                fill="black"
                marginLeft={30}
              />
              <Text
                style={{
                  marginLeft: 2,
                  fontSize: 16,
                  marginTop: 2,
                  color: 'black',
                }}>
                Beijing
              </Text>
            </View>
          </View>
          <Icon
            name="map-outline"
            width={33}
            height={33}
            fill="black"
            style={{marginRight: 15}}
          />
        </View>
      </View>
      <View style={{alignItems: 'center', marginTop: 20}}>
        <Input
          accessoryRight={<Icon name="search-outline" />}
          placeholder="Search by store name or address"
          style={styles.input}
        />
      </View>
      <View style={{marginTop: 20}}>
        <FlatList
          data={recommendData}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      <View style={{marginTop: 20}}>
        <View style={styles.filter}>
          <FileterView item="Nearby" />
          <FileterView item="Gourmets" />
          <FileterView item="Sorting" />
          <FileterView item="Filter" />
        </View>
        {/* <View style={styles.line} /> */}
      </View>
      <SafeAreaView>
        <ScrollView
          contentContainerStyle={{paddingBottom: 300}}
          showsVerticalScrollIndicator={false}>
          <View style={{marginTop: 15, alignItems: 'center'}}>
            {foodData.map((item, index) => {
              return (
                <FoodCard key={index} item={item} navigation={navigation} />
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
