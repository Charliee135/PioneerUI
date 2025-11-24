import React from 'react';
import {View, Text, SafeAreaView, ScrollView} from 'react-native';
import {styles} from '../styles/subscriptStyle';
import {Avatar, Divider} from '@ui-kitten/components';

// const img = require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg');

const subData = [
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
  {
    id: 1,
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Aaaa',
    time: '07-08',
  },
];

const SubCard = ({item}) => {
  return (
    <View style={styles.cardContainer}>
      <Avatar source={item.avatar} size="giant" />
      <View style={styles.content}>
        <View>
          <Text style={styles.userName}>{item.userName}</Text>
          <View style={{flexDirection: 'row', marginTop: 5}}>
            <Text style={styles.text}>开始关注你了</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </View>
        <View style={styles.reSub}>
          <Text style={{color: 'orange', fontWeight: '500'}}>回关</Text>
        </View>
      </View>
    </View>
  );
};

export const Subscriptions = (): React.ReactElement => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {subData.map((item, index) => {
          return (
            <>
              <SubCard item={item} key={index} />
              <Divider />
            </>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};
