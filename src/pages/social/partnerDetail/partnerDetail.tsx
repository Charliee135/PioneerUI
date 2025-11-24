import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import {styles} from '../styles/partnerDetailStyle';
import LinearGradient from 'react-native-linear-gradient';
import {Avatar, Icon} from '@ui-kitten/components';
import {BlurView} from '@react-native-community/blur';

const bgImg = require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg');

const aboutData = [
  {
    id: 1,
    iconName: 'search-outline',
    backGroundColor: '#C9F7AE',
    textColor: '#57D344',
    text: 'enfp',
  },
  {
    id: 1,
    iconName: 'search-outline',
    backGroundColor: '#FFE199',
    textColor: '#FF9F00',
    text: '21 years-old',
  },
  {
    id: 1,
    iconName: 'search-outline',
    backGroundColor: '#8BE374',
    textColor: '#3AB333',
    text: '女性',
  },
  {
    id: 1,
    iconName: 'search-outline',
    backGroundColor: '#FFC3B2',
    textColor: '#F93940',
    text: '21 years-old',
  },
  {
    id: 1,
    iconName: 'search-outline',
    backGroundColor: '#C9F7AE',
    textColor: '#3AB333',
    text: '双子座',
  },
  {
    id: 1,
    iconName: 'search-outline',
    backGroundColor: '#C9F7AE',
    textColor: '#3AB333',
    text: '双子座',
  },
];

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
    coverImg: 'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    avatar: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    userName: 'Aaaa',
    time: '07-23',
    likes: 3367,
  },
];

const BlurredContent = ({children, index, scrollOffset}) => {
  const getBlurIntensity = () => {
    const position = index * 110;
    const distance = position - scrollOffset;
    return Math.max(0, Math.min(2, (distance - 200) / 300));
  };
  return (
    <Animated.View
      style={[
        styles.blurredContainer,
        {
          opacity: 1 - getBlurIntensity(),
          transform: [
            {
              scale: 1 - getBlurIntensity() * 0.1,
            },
          ],
        },
      ]}>
      {children}
    </Animated.View>
  );
};

const AboutContainer = ({item}) => {
  return (
    <View style={styles.aboutContainerWrapper}>
      {/* <BlurView
        style={styles.absoluteBlur}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor={item.backGroundColor}
      /> */}
      <View
        style={[
          styles.aboutContainerContent,
          {backgroundColor: `${item.backGroundColor}80`},
        ]}>
        <Icon
          name={item.iconName}
          width={18}
          height={18}
          fill={item.textColor}
        />
        <Text
          style={[styles.meText, {color: item.textColor}]}
          numberOfLines={1}>
          {item.text}
        </Text>
      </View>
    </View>
  );
};

const MeContent = ({scrollOffset}) => {
  return (
    <BlurredContent index={0} scrollOffset={scrollOffset}>
      <View>
        <View style={{marginBottom: 10}}>
          <View style={styles.tripContainer}>
            <Icon name="pin-outline" width={20} height={20} fill="black" />
            <Text style={styles.tripTitle}>Destination : </Text>
            <View style={{maxWidth: 250}}>
              <Text
                style={{textDecorationLine: 'underline', marginLeft: 5}}
                numberOfLines={1}>
                Australia
              </Text>
            </View>
          </View>
          <View style={styles.tripContainer}>
            <Icon name="clock-outline" width={20} height={20} fill="black" />
            <Text style={styles.tripTitle}>Estimated departure time : </Text>
            <View style={{maxWidth: 160}}>
              <Text
                style={{textDecorationLine: 'underline', marginLeft: 5}}
                numberOfLines={1}>
                2024.10.24 - 2024.11.10
              </Text>
            </View>
          </View>
          <View style={styles.tripContainer}>
            <Icon name="people-outline" width={20} height={20} fill="black" />
            <Text style={styles.tripTitle}>Looking for people: </Text>
            <Text
              style={{textDecorationLine: 'underline', marginLeft: 5}}
              numberOfLines={1}>
              3 total
            </Text>
          </View>
        </View>
        <BlurredContent index={1} scrollOffset={scrollOffset}>
          <View style={styles.aboutSection}>
            <View style={styles.aboutHeader}>
              <Text style={styles.sectionTitle}>About trip</Text>
              <TouchableOpacity>
                <Icon
                  name="chevron-right-outline"
                  width={25}
                  height={25}
                  fill="black"
                />
              </TouchableOpacity>
            </View>
            <View style={styles.content}>
              {aboutData.map((item, index) => {
                return <AboutContainer item={item} key={index} />;
              })}
            </View>
          </View>
        </BlurredContent>
        <BlurredContent index={2} scrollOffset={scrollOffset}>
          <View style={styles.interestSection}>
            <View style={styles.aboutHeader}>
              <Text style={styles.sectionTitle}>About me</Text>
              <TouchableOpacity>
                <Icon
                  name="chevron-right-outline"
                  width={25}
                  height={25}
                  fill="black"
                />
              </TouchableOpacity>
            </View>
            <View style={styles.content}>
              {aboutData.map((item, index) => {
                return <AboutContainer item={item} key={index} />;
              })}
            </View>
          </View>
        </BlurredContent>
      </View>
    </BlurredContent>
  );
};

const FootprintContent = ({scrollOffset}) => {
  return (
    <BlurredContent index={0} scrollOffset={scrollOffset}>
      <View>
        <View style={styles.footPrintContainer}>
          <Text style={[styles.sectionTitle, {marginBottom: 10}]}>
            Places I've been to
          </Text>
          <View style={{alignItems: 'center'}}>
            <Image
              source={bgImg}
              style={{width: 350, height: 300, resizeMode: 'cover'}}
            />
          </View>
          <Text style={[styles.sectionTitle, {marginTop: 30, marginBottom: 5}]}>
            My story
          </Text>
          <Text style={{textAlign: 'justify', lineHeight: 20}}>
            I have been to Shanghai, its a really beautiful place. And if I have
            another chance to be there I will definitely go to a restaurant
            named cccc,its food omg was so good that i cant forget its taste.I
            have been to Shanghai, its a really beautiful place. And if I have
            another chance to be there I will definitely go to a restaurant
            named cccc,its food omg was so good that i cant forget its taste.
          </Text>
        </View>
      </View>
    </BlurredContent>
  );
};

const PostContent = ({item, index, scrollOffset}): React.ReactElement => {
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
    <BlurredContent index={index} scrollOffset={scrollOffset}>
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
    </BlurredContent>
  );
};

export const PartnerDetail = ({navigation}): React.ReactElement => {
  const [dominantColor, setDominantColor] = useState('#CEEFFF');
  const [activeTab, setActiveTab] = useState('Me');
  const [scrollOffset, setScrollOffset] = useState(0);

  const handleScroll = event => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
  };

  const renderContent = data => {
    const leftColumn = data.filter(item => item.id % 2 !== 0);
    const rightColumn = data.filter(item => item.id % 2 === 0);

    switch (activeTab) {
      case 'Footprint':
        return <FootprintContent scrollOffset={scrollOffset} />;
      case 'Post':
        return (
          <View style={styles.postWrapper}>
            <View style={styles.column}>
              {leftColumn.map((item, index) => (
                <PostContent
                  key={index}
                  item={item}
                  index={index}
                  scrollOffset={scrollOffset}
                />
              ))}
            </View>
            <View style={styles.column}>
              {rightColumn.map((item, index) => (
                <PostContent
                  key={index}
                  item={item}
                  index={index}
                  scrollOffset={scrollOffset}
                />
              ))}
            </View>
          </View>
        );
      default:
        return <MeContent scrollOffset={scrollOffset} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}>
        <ImageBackground source={bgImg} style={styles.image}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-circle-left-outline"
                width={33}
                height={33}
                fill="white"
                style={{marginLeft: 12}}
              />
            </TouchableOpacity>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity>
                <Icon
                  name="more-horizontal-outline"
                  width={33}
                  height={33}
                  fill="white"
                  style={{marginRight: 30}}
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon
                  name="star-outline"
                  width={33}
                  height={33}
                  fill="white"
                  style={{marginRight: 12}}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.body}>
            <Text style={styles.title}>Aaaa</Text>
            <Text style={styles.descrip} numberOfLines={1}>
              Life is always full of surprises however but no however
            </Text>
            <Text style={styles.subtitle}>IP属地: 北京</Text>
          </View>
          <View style={styles.imageOverlay}>
            <LinearGradient
              colors={['transparent', dominantColor]}
              style={styles.gradientOverlay}>
              <TouchableOpacity
                style={{flexDirection: 'row', alignItems: 'center'}}
                onPress={() => setActiveTab('Footprint')}>
                <Icon
                  name="globe-2-outline"
                  width={25}
                  height={25}
                  fill="white"
                />
                <Text style={styles.about}>Footprint</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{flexDirection: 'row', alignItems: 'center'}}
                onPress={() => setActiveTab('Me')}>
                <Icon
                  name="person-outline"
                  width={25}
                  height={25}
                  fill="white"
                />
                <Text style={styles.about}>Me</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{flexDirection: 'row', alignItems: 'center'}}
                onPress={() => setActiveTab('Post')}>
                <Icon
                  name="trending-down-outline"
                  width={25}
                  height={25}
                  fill="white"
                />
                <Text style={styles.about}>Post</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </ImageBackground>
        <LinearGradient
          colors={[dominantColor, '#98D7FE']}
          style={styles.scrollView}>
          {renderContent(postData)}
        </LinearGradient>
      </ScrollView>
      {activeTab === 'Me' && (
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => navigation.navigate('partnerChat')}>
          <Text style={styles.chatButtonText}>Chat Now</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};
