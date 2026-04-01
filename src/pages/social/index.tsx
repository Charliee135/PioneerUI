import React from 'react';
import {
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {styles} from './styles/partnerPostStyle';
import {Icon} from '@ui-kitten/components';
import {SafeAreaView} from 'react-native-safe-area-context';

const maleIcon = require('../../../assets/Icon/男性.png');
const femaleIcon = require('../../../assets/Icon/女性.png');

const postData = [
  {
    id: 1,
    gender: '男',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaaaaaa',
    userIntro: 'Life is always full of surprises',
    post: 2,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['宠物勿扰', '爱摄影', '90后'],
    time: '2024/11月',
    destination: 'Australia',
  },
  {
    id: 2,
    gender: '女',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Bella',
    userIntro: 'Travel makes life better',
    post: 5,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['吃货', '会做饭', '自由职业'],
    time: '2024/12月',
    destination: 'Japan',
  },
  {
    id: 3,
    gender: '女',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Cathy',
    userIntro: 'Keep exploring the world',
    post: 3,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['户外运动', '不抽烟', '随和'],
    time: '2025/1月',
    destination: 'Thailand',
  },
  {
    id: 4,
    gender: '男',
    avatar: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'David',
    userIntro: 'Adventure awaits',
    post: 8,
    postImg: [
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
      require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    ],
    userDescrip: ['摄影师', '早起党', '健身'],
    time: '2025/2月',
    destination: 'New Zealand',
  },
];

// 标签组件
const TagView = ({item, isFirst, isMale}) => {
  return (
    <View
      style={[
        styles.textContainer,
        isFirst
          ? isMale
            ? styles.tagPosts
            : styles.tagPostsFemale
          : styles.tagDefault,
      ]}>
      <Text
        style={[styles.text, isFirst && styles.textWhite]}
        numberOfLines={1}>
        {item}
      </Text>
    </View>
  );
};

// 伙伴卡片组件
const PartnerCard = ({item, navigation}) => {
  const isMale = item.gender === '男';

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.95}
      onPress={() => navigation.navigate('partnerDetail')}>
      <View style={styles.contentContainer}>
        {/* 头像区域 */}
        <View style={styles.avatarSection}>
          <Image source={item.avatar} style={[styles.avatar, {borderColor: isMale ? '#93C5FD' : '#F8B4D9'}]} />
          <View
            style={[
              styles.genderBadge,
              isMale ? styles.genderBadgeMale : styles.genderBadgeFemale,
            ]}>
            <Image
              source={isMale ? maleIcon : femaleIcon}
              style={styles.genderIcon}
            />
            <Text
              style={[
                styles.genderText,
                isMale ? styles.genderTextMale : styles.genderTextFemale,
              ]}>
              {item.gender}
            </Text>
          </View>
        </View>

        {/* 信息区域 */}
        <View style={styles.infoSection}>
          {/* 用户名和简介 */}
          <View style={styles.nameRow}>
            <Text style={styles.userName} numberOfLines={1}>
              {item.userName}
            </Text>
            <Text numberOfLines={1} style={styles.introText}>
              {item.userIntro}
            </Text>
          </View>

          {/* 标签 */}
          <View style={styles.tagsRow}>
            <TagView
              item={`${item.post} Posts`}
              isFirst={true}
              isMale={isMale}
            />
            {item.userDescrip.map((desc, index) => (
              <TagView key={index} item={desc} isFirst={false} isMale={isMale} />
            ))}
          </View>

          {/* 时间信息 */}
          <View style={styles.infoRow}>
            <Icon
              name="calendar-outline"
              width={14}
              height={14}
              fill="#6B7280"
              style={styles.infoIcon}
            />
            <Text style={styles.timeTitleText}>出发 </Text>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>

          {/* 目的地信息 */}
          <View style={styles.infoRow}>
            <Icon
              name="pin-outline"
              width={14}
              height={14}
              fill="#6B7280"
              style={styles.infoIcon}
            />
            <Text style={styles.timeTitleText}>目的地 </Text>
            <Text style={styles.timeText}>{item.destination}</Text>
          </View>

          {/* 图片展示 - 最多3张 */}
          <View style={styles.imageRow}>
            {item.postImg.slice(0, 3).map((img, index) => (
              <Image key={index} source={img} style={styles.bgImg} />
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const PartnerPost = ({navigation}): React.ReactElement => {
  return (
    <SafeAreaView edges={['top']} style={styles.pageContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 搜索栏 */}
      <View style={styles.searchHeader}>
        <TouchableOpacity
          style={styles.searchBox}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('SocialHome')}>
          <Icon name="search-outline" width={20} height={20} fill="#9CA3AF" />
          <Text style={styles.searchPlaceholder}>搜索旅伴、目的地...</Text>
        </TouchableOpacity>
      </View>

      {/* 筛选标签 */}
      <View style={styles.filterContainer}>
        <TouchableOpacity style={[styles.filterItem, styles.filterItemActive]}>
          <Icon name="grid-outline" width={14} height={14} fill="#FFFFFF" />
          <Text style={[styles.filterText, styles.filterTextActive]}>筛选</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterItem}>
          <Icon name="pin-outline" width={14} height={14} fill="#6B7280" />
          <Text style={styles.filterText}>附近</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterItem}>
          <Icon name="star-outline" width={14} height={14} fill="#6B7280" />
          <Text style={styles.filterText}>推荐</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterItem}>
          <Icon name="clock-outline" width={14} height={14} fill="#6B7280" />
          <Text style={styles.filterText}>最新</Text>
        </TouchableOpacity>
      </View>

      {/* 卡片列表 */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}>
        {postData.map(item => (
          <PartnerCard key={item.id} item={item} navigation={navigation} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
