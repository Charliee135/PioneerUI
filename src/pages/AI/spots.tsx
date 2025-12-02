import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import {styles} from './styles/locationDetail';
import {Icon} from '@ui-kitten/components';

const bgImg = require('../../../assets/Image/BgImg/v2-0773943bbae16d7aa8adde4526e61db6_r.jpg');

const guideData = [
  {
    id: 1,
    title: '乾隆大帝展览',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: 2,
    title: '清代珍宝展',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: 3,
    title: '故宫文物展cdvevefrefrfefewdewdedwdw',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: 4,
    title: '故宫文物展cdvevefrefrfefewdewdedwdw',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: 5,
    title: '故宫文物展cdvevefrefrfefewdewdedwdw',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
  {
    id: 6,
    title: '故宫文物展cdvevefrefrfefewdewdedwdw',
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
  },
];

const postData = [
  {
    id: 1,
    cover: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    title: 'My trip in Beijing denewbjfbewudbobioi',
  },
  {
    id: 2,
    cover: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    title: 'My trip in Beijing',
  },
  {
    id: 3,
    cover: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    title: 'My trip in Beijing',
  },
];

const AttractionCard = ({title, image}) => {
  return (
    <View style={styles.attractCard}>
      <Image source={image} style={styles.attractImg} />
      <Text style={styles.attractText} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
};

const PostCard = ({item}) => {
  return (
    <View style={styles.coverContainer}>
      <Image source={item.cover} style={styles.coverImg} />
      <Text style={styles.postText} numberOfLines={1}>
        {item.title}
      </Text>
    </View>
  );
};

export const Spots = ({navigation, route}): React.ReactElement => {
  // 从路由参数中获取 title
  const spotTitle = route?.params?.title || undefined;
  
  return (
    <View style={styles.container}>
      {/* 1. 固定背景图，覆盖全屏 */}
      <Image source={bgImg} style={styles.fixedBg} />
      <View style={styles.darkOverlay} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 头部导航按钮 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-circle-left"
              width={33}
              height={33}
              fill="white"
              style={{marginLeft: 12}}
            />
          </TouchableOpacity>
          <View style={styles.rightHeader}>
            <TouchableOpacity>
              <Icon
                name="person-outline"
                width={33}
                height={33}
                fill="white"
                style={{marginRight: 18}}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Icon
                name="more-horizontal"
                width={33}
                height={33}
                fill="white"
              />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* 景点信息：自然撑开高度，解决遮挡问题 */}
        <View style={styles.body}>
          <Text style={styles.title}>{spotTitle}</Text>
          <View style={styles.infoContainer}>
            <View style={{marginRight: 5}}>
              <Text style={styles.infoTittle}>Opening hours </Text>
              <Text style={styles.infoTittle}>Contact </Text>
              <Text style={styles.infoTittle}>Tickets (¥)</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.infoText}> 09:00 - 17:00</Text>
              <Text style={styles.infoText}> +86 (10) 640006326</Text>
              <Text style={styles.infoText}>60</Text>
            </View>
          </View>
        </View>

        {/* 间隔，确保信息和卡片有距离 */}
        <View style={{height: 40}} />

        {/* 白色圆角卡片内容区域 */}
        <View style={styles.contentCard}>
          {/* About 部分 */}
          <View style={styles.section}>
            <Text style={styles.introText}>About</Text>
            <Text style={styles.about}>
              Consisting of more than 9,000 rooms and spread over 250 acres,
              this huge palace complex was built in the 15th century and later
              extensively renovated and restored during the Qing Dynasty in
              the 18th century. This palace complex is a magnificent example
              of traditional Chinese architecture and serves as a symbol of
              China's rich history and cultural heritage. Visitors from around
              the world come to marvel at the grandeur of the Forbidden City,
              exploring its vast courtyards, halls, and gardens, each with its
              own unique character and story to tell. The Forbidden City
              remains a must-see attraction for anyone interested in China's
              history and culture.
            </Text>
            <Icon
              name="arrow-ios-forward-outline"
              width={30}
              height={30}
              fill="#666"
              style={{alignSelf: 'flex-end', marginTop: 10}}
            />
          </View>

          {/* 游玩指南部分 */}
          <View style={{marginBottom: 40}}>
            <Text style={[styles.introText,{marginLeft: 20}]}>游玩指南</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 15}} 
            >
              {guideData.map((item, index) => (
                <View 
                  key={item.id} 
                  style={{
                    marginRight: 15,
                    marginTop: index % 2 === 1 ? 40 : 0, // 交错排列，偶数项下沉
                  }}
                >
                  <AttractionCard title={item.title} image={item.image} />
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Posts 部分 */}
          <View style={[styles.section, {borderBottomWidth: 0}]}>
            <Text style={styles.introText}>Posts</Text>
            <View style={{flexDirection: 'row'}}>
              {postData.length > 2 ? (
                <>
                  {postData.slice(0, 2).map((item, index) => (
                    <PostCard item={item} key={index} />
                  ))}
                  <TouchableOpacity style={styles.moreContainer}>
                    <Icon
                      name="arrowhead-right-outline"
                      width={40}
                      height={40}
                      fill="#666"
                    />
                  </TouchableOpacity>
                </>
              ) : (
                postData.map((item, index) => (
                  <PostCard item={item} key={index} />
                ))
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
