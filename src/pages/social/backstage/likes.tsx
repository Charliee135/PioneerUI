import {Avatar, Divider, Icon} from '@ui-kitten/components';
import React from 'react';
import {View, Text, Image, SafeAreaView, ScrollView} from 'react-native';
import {styles} from '../styles/likeStyle';

const likesData = [
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 2,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 3,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 4,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 4,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 4,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 4,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
  {
    id: 4,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    userName: 'Aaaaa',
    time: '昨天 11:17',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
  },
];

const CommentCard = () => {
  return (
    <View style={styles.chatContainer}>
      <Icon name="message-circle" width={18} height={18} fill="#98D7FE" />
      <Text style={styles.text}>私信感谢</Text>
    </View>
  );
};

const LikeCard = ({item}) => {
  return (
    <View>
      <View style={styles.likeContainer}>
        <Avatar source={item.avatar} size="large" />
        <View style={styles.content}>
          <View style={{justifyContent: 'space-between'}}>
            <Text style={styles.userName}>{item.userName}</Text>
            <View style={{flexDirection: 'row', marginBottom: 5}}>
              <Text style={{fontSize: 13}}>赞了你的笔记</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
          <Image source={item.cover} style={styles.img} />
        </View>
      </View>
      <View style={{marginLeft: 60, marginTop: 7, marginBottom: 20}}>
        <CommentCard />
      </View>
    </View>
  );
};

export const Likes = (): React.ReactElement => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {likesData.map((item, index) => {
          return (
            <>
              <LikeCard item={item} key={index} />
              <Divider />
            </>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};
