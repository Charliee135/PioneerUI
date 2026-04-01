import React, {Component, useEffect, useState} from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {styles} from '../styles/socialPostStyle';
import {Avatar, Icon} from '@ui-kitten/components';

const postData = [
  {
    id: 1,
    coverImg: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
  {
    id: 2,
    coverImg: 'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
  {
    id: 3,
    coverImg: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
  {
    id: 4,
    coverImg: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
  {
    id: 5,
    coverImg: 'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
  {
    id: 6,
    coverImg: 'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
];

const PostCard = ({item}): React.ReactElement => {
  const [aspectRatio, setAspectRatio] = useState(1);
  useEffect(() => {
    if (typeof item.coverImg === 'number') {
      // Handle the case for local images
      const img = Image.resolveAssetSource(item.coverImg);
      const ratio = img.width / img.height;
      setAspectRatio(ratio);
    } else {
      // For remote images
      Image.getSize(
        item.coverImg,
        (width, height) => {
          const ratio = width / height;
          setAspectRatio(ratio);
        },
        error => console.log('Error loading image:', error),
      );
    }
  }, [item.coverImg]);

  return (
    <TouchableOpacity style={styles.postContainer}>
      <Image
        source={
          typeof item.coverImg === 'string'
            ? {uri: item.coverImg}
            : item.coverImg
        }
        style={[
          styles.postImg,
          aspectRatio >= 1 ? styles.landscape : styles.portrait,
        ]}
      />
      <Text style={styles.introText} numberOfLines={1}>
        {item.intro}
      </Text>
      <View style={styles.rowContainer}>
        <Avatar source={item.avatar} size="medium" />
        <View style={{marginLeft: 5}}>
          <Text style={styles.userName}>{item.userName}</Text>
          <Text style={{fontSize: 13}}>{item.time}</Text>
        </View>
        <View style={styles.iconContainer}>
          <Icon
            name="heart-outline"
            width={20}
            height={20}
            fill="grey"
            style={{marginRight: 4}}
          />
          <Text>{item.likes}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const Social = ({navigation}): React.ReactElement => {
  const leftColumn = postData.filter(item => item.id % 2 !== 0);
  const rightColumn = postData.filter(item => item.id % 2 === 0);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingBottom: 0,
        backgroundColor: '#f7f7f7',
      }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-back"
            width={33}
            height={33}
            fill="black"
            style={{marginLeft: 12}}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon
            name="search"
            width={33}
            height={33}
            fill="black"
            style={{marginRight: 12}}
          />
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.column}>
            {leftColumn.map((item, index) => (
              <View key={index}>
                <PostCard item={item} />
              </View>
            ))}
          </View>
          <View style={styles.column}>
            {rightColumn.map((item, index) => (
              <View key={index}>
                <PostCard item={item} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
