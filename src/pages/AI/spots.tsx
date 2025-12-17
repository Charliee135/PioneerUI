import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import {styles} from './styles/locationDetail';
import {styles as spotStyles} from './styles/spotsStyle';
import {Icon} from '@ui-kitten/components';
import {NavigationModal} from './route-details/components/navigationModal';

const bgImg = require('../../../assets/Image/BgImg/v2-0773943bbae16d7aa8adde4526e61db6_r.jpg');

const photoSpots = [
  {
    id: 1,
    image: require('../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    location: '太和殿广场',
    coordinate: {latitude: 39.916345, longitude: 116.397072}, // 模拟坐标
  },
  {
    id: 2,
    image: require('../../../assets/Image/BgImg/WechatIMG3596.jpeg'),
    location: '角楼倒影',
    coordinate: {latitude: 39.922998, longitude: 116.39162},
  },
  {
    id: 3,
    image: require('../../../assets/Image/BgImg/WechatIMG3598.jpeg'),
    location: '御花园亭子',
    coordinate: {latitude: 39.920808, longitude: 116.397022},
  },
  {
    id: 4,
    image: require('../../../assets/Image/BgImg/v2-0773943bbae16d7aa8adde4526e61db6_r.jpg'),
    location: '金水桥畔',
    coordinate: {latitude: 39.914216, longitude: 116.397047},
  },
];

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

const tipsData = [
  '游客需从午门（南门）进入，神武门（北门）仅供出口，游览线路为单向。',
  '为了文物保护，展厅内请勿使用闪光灯、自拍杆。',
  '禁止携带食物和有色饮料进入展馆，请保持环境整洁。',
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

  const [showNavModal, setShowNavModal] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<any>(null);

  const handleNavigate = async (appName: string) => {
    if (!selectedSpot || !selectedSpot.coordinate) {
      Alert.alert('提示', '目的地坐标信息缺失');
      return;
    }

    const {latitude: toLat, longitude: toLng} = selectedSpot.coordinate;
    const toName = selectedSpot.location;
    let url = '';

    switch (appName) {
      case '高德地图':
        url = `amapuri://route/plan?sourceApplication=PioneerUI&dlat=${toLat}&dlon=${toLng}&dname=${encodeURIComponent(
          toName || '目的地',
        )}&dev=0&t=0`;
        break;

      case '百度地图':
        url = `baidumap://map/direction?destination=latlng:${toLat},${toLng}|name:${encodeURIComponent(
          toName || '目的地',
        )}&mode=driving&coord_type=gcj02`;
        break;

      case 'Apple 地图':
        url = `http://maps.apple.com/?daddr=${toLat},${toLng}&dirflg=d`;
        break;
    }

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        setShowNavModal(false);
      } else {
        Alert.alert('提示', `未安装${appName}，是否前往安装？`, [
          {text: '取消', style: 'cancel'},
          {
            text: '前往',
            onPress: () => {
              const storeUrl =
                appName === '高德地图'
                  ? 'https://apps.apple.com/cn/app/id461703208'
                  : appName === '百度地图'
                  ? 'https://apps.apple.com/cn/app/id452186370'
                  : '';
              if (storeUrl) Linking.openURL(storeUrl);
            },
          },
        ]);
      }
    } catch (error) {
      console.error('打开地图失败:', error);
      Alert.alert('错误', '无法打开地图应用');
    }
  };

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
              extensively renovated and restored during the Qing Dynasty in the
              18th century. This palace complex is a magnificent example of
              traditional Chinese architecture and serves as a symbol of China's
              rich history and cultural heritage. Visitors from around the world
              come to marvel at the grandeur of the Forbidden City, exploring
              its vast courtyards, halls, and gardens, each with its own unique
              character and story to tell. The Forbidden City remains a must-see
              attraction for anyone interested in China's history and culture.
            </Text>
            <Icon
              name="arrow-ios-forward-outline"
              width={30}
              height={30}
              fill="#666"
              style={{alignSelf: 'flex-end', marginTop: 10}}
            />
          </View>

          {/* 温馨提示 Tips 部分 */}
          <View
            style={{
              backgroundColor: '#FFF8E1',
              borderRadius: 16,
              padding: 16,
              marginHorizontal: 20,
              marginBottom: 50,
              marginTop: -10,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}>
              <Icon
                name="bulb-outline"
                width={22}
                height={22}
                fill="#FFB300"
                style={{marginRight: 8}}
              />
              <Text style={{fontSize: 17, fontWeight: '700', color: '#8D6E63'}}>
                温馨提示
              </Text>
            </View>
            {tipsData.map((tip, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  marginBottom: 8,
                  alignItems: 'flex-start',
                }}>
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: '#FFB300',
                    marginTop: 8,
                    marginRight: 10,
                  }}
                />
                <Text
                  style={{
                    fontSize: 14,
                    color: '#5D4037',
                    lineHeight: 22,
                    flex: 1,
                  }}>
                  {tip}
                </Text>
              </View>
            ))}
          </View>

          {/* 游玩指南部分 */}
          <View style={{marginBottom: 20}}>
            <Text style={[styles.introText, {marginLeft: 20}]}>游玩指南</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 20,
                paddingBottom: 15,
              }}>
              {guideData.map((item, index) => (
                <View
                  key={item.id}
                  style={{
                    marginRight: 15,
                    marginTop: index % 2 === 1 ? 40 : 0, // 交错排列，偶数项下沉
                  }}>
                  <AttractionCard title={item.title} image={item.image} />
                </View>
              ))}
            </ScrollView>
          </View>

          {/* 最佳机位 Photo Spots */}
          <View style={{marginBottom: 50}}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 20, // 内容两侧留白，保证滑动体验
              }}>
              {/* 引导头卡片 */}
              <View
                style={{
                  height: 200,
                  justifyContent: 'center',
                  marginRight: 10,
                  paddingLeft: 5,
                }}>
                <View
                  style={{
                    width: 40,
                    height: 140,
                    borderRadius: 20,
                    backgroundColor: '#f5f5f5',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 1,
                    borderColor: '#e0e0e0',
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#666',
                      fontWeight: 'bold',
                      width: 14,
                      textAlign: 'center',
                      lineHeight: 18,
                    }}>
                    摄影灵感
                  </Text>
                </View>
              </View>

              {photoSpots.map((item, index) => (
                <View key={item.id} style={spotStyles.photoSpotContainer}>
                  <Image
                    source={item.image}
                    style={spotStyles.photoSpotImage}
                  />
                  {/* 黑色半透明遮罩 */}
                  <View style={spotStyles.photoSpotOverlay} />

                  {/* 取景框 UI */}
                  <View style={spotStyles.cornerTopLeft} />
                  <View style={spotStyles.cornerTopRight} />
                  <View style={spotStyles.cornerBottomLeft} />
                  <View style={spotStyles.cornerBottomRight} />

                  {/* 中心焦点 */}
                  <View style={spotStyles.focusPoint}>
                    <View style={spotStyles.focusLineH} />
                    <View style={spotStyles.focusLineV} />
                  </View>

                  {/* 底部地点标签 - 可点击 */}
                  <TouchableOpacity
                    style={spotStyles.locationTag}
                    activeOpacity={0.8}
                    onPress={() => {
                      setSelectedSpot(item);
                      setShowNavModal(true);
                    }}>
                    <Icon
                      name="pin-outline"
                      width={14}
                      height={14}
                      fill="#fff"
                    />
                    <Text style={spotStyles.locationText}>{item.location}</Text>
                    <Icon
                      name="arrow-ios-forward-outline"
                      width={12}
                      height={12}
                      fill="#fff"
                      style={{marginLeft: 2, opacity: 0.8}}
                    />
                  </TouchableOpacity>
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

      <NavigationModal
        visible={showNavModal}
        onClose={() => setShowNavModal(false)}
        onSelectApp={handleNavigate}
      />
    </View>
  );
};
