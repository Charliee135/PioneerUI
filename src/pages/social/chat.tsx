import React from 'react';
import {
  Text,
  View,
  Image,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {styles} from './styles/chatStyle';
import {Avatar} from '@ui-kitten/components';

const likeImg = require('../../../assets/Image/ChatImg/like.png');
const firstImg = require('../../../assets/Image/ChatImg/chat.png');
const secondImg = require('../../../assets/Image/ChatImg/comment.png');

const chatData = [
  {
    id: 1,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 2,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 3,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 4,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 5,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 6,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 7,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 8,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 9,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
  {
    id: 10,
    avatar: require('../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    title: 'Aaaa',
    time: '10-20',
    content:
      ' Because u are so cute and lovely and I really want to have a dinner with u ,is that ok?',
  },
];

const ChatCard = ({item}) => {
  return (
    <View style={styles.chatContainer}>
      <Avatar source={item.avatar} size="giant" />
      <View style={styles.chatContent}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <Text numberOfLines={1} style={styles.content}>
          {item.content}
        </Text>
      </View>
    </View>
  );
};

export const Chat = ({navigation}): React.ReactElement => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('likes')}>
            <Image source={likeImg} style={styles.chatImg} />
            <Text style={styles.topText}>赞和收藏</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('subscriptions')}>
            <Image source={likeImg} style={styles.chatImg} />
            <Text style={styles.topText}>关注订阅</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('comments')}>
            <Image source={likeImg} style={styles.chatImg} />
            <Text style={styles.topText}>评论转发</Text>
          </TouchableOpacity>
        </View>
        <View style={{alignItems: 'center', marginTop: 30}}>
          <View style={styles.chatContainer}>
            <Image source={firstImg} style={styles.activityImg} />
            <View style={styles.chatContent}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.title}>活动信息</Text>
                <Text style={styles.time}>星期一</Text>
              </View>
              <Text numberOfLines={1} style={styles.content}>
                送宝宝去给迪士尼配音？接不接！
              </Text>
            </View>
          </View>
          <View style={styles.chatContainer}>
            <Image source={secondImg} style={styles.activityImg} />
            <View style={styles.chatContent}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.title}>陌生人信息</Text>
                <Text style={styles.time}>星期一</Text>
              </View>
              <Text numberOfLines={1} style={styles.content}>
                你好你好你好你好你好你好你好
              </Text>
            </View>
          </View>
          {chatData.map((item, index) => {
            return <ChatCard item={item} key={index} />;
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
