import React from 'react';
import {
  Text,
  View,
  Image,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {styles} from './styles/partnerPostStyle';
import {Icon} from '@ui-kitten/components';
import LinearGradient from 'react-native-linear-gradient';

const maleIcon = require('../../../assets/Icon/男性.png');
const femaleIcon = require('../../../assets/Icon/女性.png');

const postData = [
  {
    id: 1,
    gender: '男',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaaaaaa',
    userIntro: 'Life is always full of surprises however but no however',
    post: 2,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['宠物勿扰', '宠物勿扰', '宠物勿扰'],
    time: '2024/11月左右',
    destination: 'Australia',
  },
  {
    id: 2,
    gender: '女',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaa',
    userIntro: 'Life is always full of surprises',
    post: 2,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['宠物勿扰', '宠物勿扰', '宠物勿扰'],
    time: '2024/11月左右',
    destination: 'Australia',
  },
  {
    id: 3,
    gender: '女',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaa',
    userIntro: 'Life is always full of surprises',
    post: 2,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['宠物勿扰', '宠物勿扰', '宠物勿扰'],
    time: '2024/11月左右',
    destination: 'Australia',
  },
  {
    id: 4,
    gender: '女',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaa',
    userIntro: 'Life is always full of surprises',
    post: 2,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['宠物勿扰', '宠物勿扰', '宠物勿扰'],
    time: '2024/11月左右',
    destination: 'Australia',
  },
];

const TextView = ({item}) => {
  return (
    <>
      <View style={[styles.textContainer]}>
        <Text style={styles.text} numberOfLines={1}>
          {item}
        </Text>
      </View>
    </>
  );
};

const PartnerCard = ({item, navigation}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('partnerDetail')}>
      <View style={styles.contentContainer}>
        <View style={{alignItems: 'center'}}>
          <Image source={item.avatar} style={styles.avatar} />
          <View style={{flexDirection: 'row', marginTop: 8}}>
            {item.gender === '女' ? (
              <Image source={femaleIcon} style={styles.genderIcon} />
            ) : (
              <Image source={maleIcon} style={styles.genderIcon} />
            )}
            <Text style={styles.genderText}>{item.gender}</Text>
          </View>
        </View>
        <View style={{marginLeft: 10, maxWidth: 290}}>
          <View
            style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
            <View style={{maxWidth: 100}}>
              <Text style={styles.userName} numberOfLines={1}>
                {item.userName}
              </Text>
            </View>
            <View
              style={{
                maxWidth: 200,
                marginRight: 10,
                marginLeft: 15,
              }}>
              <Text numberOfLines={1} style={styles.introText}>
                {item.userIntro}
              </Text>
            </View>
          </View>
          <View style={{marginTop: 5, flexDirection: 'row'}}>
            <View
              style={[
                styles.textContainer,
                {backgroundColor: item.gender === '男' ? '#6ac7f7' : '#eea7ca'},
              ]}>
              <Text style={styles.text} numberOfLines={1}>
                {item.post} Posts
              </Text>
            </View>
            {item.userDescrip.map((item, index) => {
              return <TextView item={item} key={index} />;
            })}
          </View>
          <View
            style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
            <Icon
              name="clock-outline"
              width={18}
              height={18}
              fill="grey"
              style={{marginRight: 4}}
            />
            <Text style={styles.timeTitleText}>时间 : </Text>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
          <View
            style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
            <Icon
              name="globe-2-outline"
              width={18}
              height={18}
              fill="grey"
              style={{marginRight: 4}}
            />
            <Text style={styles.timeTitleText}>目的地 : </Text>
            <Text style={styles.timeText}>{item.destination}</Text>
          </View>
          <SafeAreaView style={{maxWidth: 275, marginTop: 10}}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {item.postImg.map((item, index) => {
                return <Image key={index} source={item} style={styles.bgImg} />;
              })}
            </ScrollView>
          </SafeAreaView>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const PartnerPost = ({navigation}): React.ReactElement => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        marginBottom: 60,
        // backgroundColor: '#f7f7f7',
        backgroundColor: '#F5F7FA',
      }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* <LinearGradient
          colors={['#CEEFFF', 'white', '#CEEFFF']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.filterContainer}>
          <TouchableOpacity style={{flexDirection: 'row'}}>
            <Icon name="funnel-outline" width={20} height={20} fill="black" />
            <Text style={styles.filterText}>筛选</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{flexDirection: 'row'}}>
            <Icon name="pin-outline" width={20} height={20} fill="black" />
            <Text style={styles.filterText}>附近</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{flexDirection: 'row'}}>
            <Icon
              name="trending-up-outline"
              width={20}
              height={20}
              fill="black"
            />
            <Text style={styles.filterText}>智能排序</Text>
          </TouchableOpacity>
        </LinearGradient> */}
        <View style={{alignItems: 'center'}}>
          {postData.map((item, index) => {
            return (
              <PartnerCard item={item} key={index} navigation={navigation} />
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
