import React from 'react';
import {View, Text, Image, SafeAreaView, ScrollView} from 'react-native';
import {styles} from '../styles/commentStyle';
import {Avatar, Icon} from '@ui-kitten/components';

const data = [
  {
    id: 1,
    img: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'aaaaaa',
    time: '四天前',
    comment:
      '去过山西，云南都很不错并且也很好吃很好玩欢迎下次再来一定要再来啊拜托了快来吧去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
  },
  {
    id: 1,
    img: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'aaaaaa',
    time: '四天前',
    comment:
      '去过山西，云南都很不错并且也很好吃很好玩欢迎下次再来一定要再来啊拜托了快来吧去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
  },
  {
    id: 1,
    img: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'Wdedaaaaa',
    time: '四天前',
    comment:
      '去过山西，云南都很不错并且也很好吃很好玩欢迎下次再来一定要再来啊拜托了快来吧去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
  },
  {
    id: 1,
    img: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'aaaaaa',
    time: '四天前',
    comment:
      '去过山西，云南都很不错并且也很好吃很好玩欢迎下次再来一定要再来啊拜托了快来吧去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
  },
  {
    id: 1,
    img: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'aaaaaa',
    time: '四天前',
    comment:
      '去过山西，云南都很不错并且也很好吃很好玩欢迎下次再来一定要再来啊拜托了快来吧去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
  },
  {
    id: 1,
    img: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
    userName: 'aaaaaa',
    time: '四天前',
    comment:
      '去过山西，云南都很不错并且也很好吃很好玩欢迎下次再来一定要再来啊拜托了快来吧去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩去过山西，云南都很不错并且也很好吃很好玩',
    cover: require('../../../../assets/Image/BgImg/WechatIMG3595.jpeg'),
  },
];

const Like = () => {
  return (
    <View style={styles.likeContainer}>
      <Icon name="heart-outline" width={20} height={20} fill="black" />
      <Text style={styles.likeText}>赞</Text>
    </View>
  );
};

const Comment = () => {
  return (
    <View style={styles.commentContainer}>
      <Icon name="message-circle-outline" width={20} height={20} fill="black" />
      <Text style={styles.likeText}>回复</Text>
    </View>
  );
};

const CommentCard = ({item}) => {
  return (
    <View style={styles.commentCard}>
      <View style={styles.content}>
        <Avatar source={item.img} size="medium" />
        <View style={styles.leftContent}>
          <Text numberOfLines={1} style={styles.username}>
            {item.userName}
          </Text>
          <View style={{flexDirection: 'row', marginBottom: 5, marginTop: 5}}>
            <Text style={styles.commentText}>评论了你的笔记</Text>
            <Text style={[styles.commentText, {marginLeft: 10}]}>
              {item.time}
            </Text>
          </View>
          <Text style={styles.text} numberOfLines={4}>
            {item.comment}
          </Text>
        </View>
        <Image source={item.cover} style={styles.cover} />
      </View>
      <View style={{flexDirection: 'row', marginTop: 15}}>
        <Like />
        <Comment />
      </View>
    </View>
  );
};

export const Comments = (): React.ReactElement => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {data.map((item, index) => {
          return <CommentCard item={item} key={index} />;
        })}
      </ScrollView>
    </SafeAreaView>
  );
};
