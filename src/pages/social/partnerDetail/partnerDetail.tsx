import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import {styles, colors} from '../styles/partnerDetailStyle';
import LinearGradient from 'react-native-linear-gradient';
import {Icon} from '@ui-kitten/components';
import {SafeAreaView} from 'react-native-safe-area-context';

// 背景图片
const bgImg = require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg');
const avatarImg = require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg');

// 旅行标签数据 - 统一蓝色系
const tripTags = [
  {id: 1, icon: 'compass-outline', text: 'enfp', isAlt: false},
  {id: 2, icon: 'calendar-outline', text: '21岁', isAlt: true},
  {id: 3, icon: 'heart-outline', text: '女性', isAlt: false},
  {id: 4, icon: 'star-outline', text: '双子座', isAlt: true},
];

// 个人标签数据
const aboutMeTags = [
  {id: 1, icon: 'camera-outline', text: '爱摄影', isAlt: false},
  {id: 2, icon: 'headphones-outline', text: '音乐控', isAlt: true},
  {id: 3, icon: 'book-open-outline', text: '读书', isAlt: false},
  {id: 4, icon: 'video-outline', text: '电影迷', isAlt: true},
  {id: 5, icon: 'shopping-bag-outline', text: '咖啡爱好者', isAlt: false},
];

// 帖子数据
const postData = [
  {
    id: 1,
    coverImg: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '北京小众景点推荐第一弹',
    time: '07-23',
    likes: 3367,
  },
  {
    id: 2,
    coverImg: 'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    intro: '澳洲自驾游攻略分享',
    time: '07-20',
    likes: 2156,
  },
  {
    id: 3,
    coverImg: require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg'),
    intro: '东京美食地图',
    time: '07-15',
    likes: 4521,
  },
  {
    id: 4,
    coverImg: 'https://scpic.chinaz.net/files/pic/pic9/201906/hpic1095.jpg',
    intro: '新西兰南岛环岛记',
    time: '07-10',
    likes: 1893,
  },
];

// ==================== 标签组件 ====================
const TagItem = ({item}: {item: typeof tripTags[0]}) => {
  return (
    <View style={[styles.tagItem, item.isAlt && styles.tagItemAlt]}>
      <Icon
        name={item.icon}
        width={16}
        height={16}
        fill={item.isAlt ? colors.warmText : colors.primary}
        style={styles.tagIcon}
      />
      <Text style={[styles.tagText, item.isAlt && styles.tagTextAlt]}>
        {item.text}
      </Text>
    </View>
  );
};

// ==================== Me Tab 内容 ====================
const MeContent = () => {
  return (
    <View>
      {/* 旅行计划卡片 */}
      <View style={styles.tripCard}>
        <View style={styles.tripHeader}>
          <View style={styles.tripIconBg}>
            <Icon name="navigation-2-outline" width={20} height={20} fill={colors.primary} />
          </View>
          <Text style={styles.tripTitle}>旅行计划</Text>
        </View>
        
        <View style={styles.tripRow}>
          <Icon name="pin-outline" width={18} height={18} fill={colors.primary} />
          <Text style={styles.tripLabel}>目的地</Text>
          <Text style={styles.tripValue}>澳大利亚 🇦🇺</Text>
        </View>
        
        <View style={styles.tripRow}>
          <Icon name="calendar-outline" width={18} height={18} fill={colors.primary} />
          <Text style={styles.tripLabel}>出发时间</Text>
          <Text style={styles.tripValue}>2024.10.24 - 2024.11.10</Text>
        </View>
        
        <View style={[styles.tripRow, styles.tripRowLast]}>
          <Icon name="people-outline" width={18} height={18} fill={colors.primary} />
          <Text style={styles.tripLabel}>寻找人数</Text>
          <Text style={styles.tripValue}>3人同行</Text>
        </View>
      </View>

      {/* 关于旅行 */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>关于旅行 ✈️</Text>
          <TouchableOpacity>
            <Icon name="chevron-right-outline" width={22} height={22} fill={colors.textSecondary} />
          </TouchableOpacity>
        </View>
        <View style={styles.tagsContainer}>
          {tripTags.map(item => (
            <TagItem key={item.id} item={item} />
          ))}
        </View>
      </View>

      {/* 关于我 */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>关于我 💫</Text>
          <TouchableOpacity>
            <Icon name="chevron-right-outline" width={22} height={22} fill={colors.textSecondary} />
          </TouchableOpacity>
        </View>
        <View style={styles.tagsContainer}>
          {aboutMeTags.map(item => (
            <TagItem key={item.id} item={item} />
          ))}
        </View>
      </View>
    </View>
  );
};

// ==================== Footprint Tab 内容 ====================
const FootprintContent = () => {
  return (
    <View>
      {/* 去过的地方 */}
      <View style={styles.footprintCard}>
        <Image source={bgImg} style={styles.footprintImage} />
        <View style={styles.footprintContent}>
          <Text style={styles.footprintTitle}>🗺️ 我去过的地方</Text>
          <Text style={styles.footprintStory}>
            上海、北京、成都、重庆、西安、杭州、厦门、三亚...
          </Text>
        </View>
      </View>

      {/* 我的故事 */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>📖 我的故事</Text>
        <Text style={[styles.footprintStory, {marginTop: 12}]}>
          我曾经去过上海，那是一个非常美丽的地方。如果有机会再去，我一定会去一家叫"cccc"的餐厅，
          那里的食物太好吃了，让我至今难以忘怀。旅行让我认识了很多有趣的人，也让我看到了更大的世界。
          希望能找到志同道合的旅伴，一起探索这个美丽的星球 🌍
        </Text>
      </View>
    </View>
  );
};

// ==================== Post Tab 内容 ====================
const PostCard = ({item}: {item: typeof postData[0]}) => {
  const [aspectRatio, setAspectRatio] = useState(1);

  useEffect(() => {
    if (typeof item.coverImg === 'number') {
      const img = Image.resolveAssetSource(item.coverImg);
      setAspectRatio(img.width / img.height);
    } else {
      Image.getSize(
        item.coverImg,
        (width, height) => setAspectRatio(width / height),
        () => {},
      );
    }
  }, [item.coverImg]);

  const isLandscape = aspectRatio >= 1;

  return (
    <TouchableOpacity style={styles.postCard} activeOpacity={0.9}>
      <Image
        source={typeof item.coverImg === 'string' ? {uri: item.coverImg} : item.coverImg}
        style={[
          styles.postImage,
          isLandscape ? styles.postImageLandscape : styles.postImagePortrait,
        ]}
      />
      <View style={styles.postInfo}>
        <Text style={styles.postTitle} numberOfLines={2}>
          {item.intro}
        </Text>
        <View style={styles.postMeta}>
          <View style={styles.postAuthor}>
            <Image source={avatarImg} style={styles.postAvatar} />
            <Text style={styles.postAuthorName}>{item.time}</Text>
          </View>
          <View style={styles.postLikes}>
            <Icon name="heart-outline" width={14} height={14} fill={colors.softText} />
            <Text style={styles.postLikesText}>{item.likes}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const PostContent = () => {
  const leftColumn = postData.filter((_, idx) => idx % 2 === 0);
  const rightColumn = postData.filter((_, idx) => idx % 2 !== 0);

  return (
    <View style={styles.postGrid}>
      <View style={styles.postColumn}>
        {leftColumn.map(item => (
          <PostCard key={item.id} item={item} />
        ))}
      </View>
      <View style={styles.postColumn}>
        {rightColumn.map(item => (
          <PostCard key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
};

// ==================== 主页面组件 ====================
export const PartnerDetail = ({navigation}): React.ReactElement => {
  const [activeTab, setActiveTab] = useState('Me');
  
  // Chat按钮动画
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    // 脉冲动画效果
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  // Tab配置
  const tabs = [
    {key: 'Footprint', icon: 'globe-2-outline', label: '足迹'},
    {key: 'Me', icon: 'person-outline', label: '关于'},
    {key: 'Post', icon: 'image-outline', label: '动态'},
  ];

  // 渲染内容
  const renderContent = () => {
    switch (activeTab) {
      case 'Footprint':
        return <FootprintContent />;
      case 'Post':
        return <PostContent />;
      default:
        return <MeContent />;
    }
  };

  return (
    <SafeAreaView edges={[]} style={styles.container}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        
        {/* 顶部背景图 */}
        <View style={styles.headerImageContainer}>
          <ImageBackground source={bgImg} style={styles.headerImage}>
            {/* 顶部渐变 */}
            <LinearGradient
              colors={['rgba(0,0,0,0.4)', 'transparent']}
              style={styles.topGradient}
            />
            {/* 底部渐变 */}
            <LinearGradient
              colors={['transparent', colors.background]}
              style={styles.bottomGradient}
            />
          </ImageBackground>
          
          {/* 导航栏 */}
          <View style={styles.navBar}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigation.goBack()}>
              <Icon name="arrow-back-outline" width={24} height={24} fill="white" />
            </TouchableOpacity>
            <View style={styles.navRightButtons}>
              <TouchableOpacity style={styles.navButton}>
                <Icon name="share-outline" width={22} height={22} fill="white" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.navButton}>
                <Icon name="star-outline" width={22} height={22} fill="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 用户信息卡片 */}
        <View style={styles.userCardContainer}>
          <View style={styles.userCard}>
            {/* 头像 */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatarWrapper}>
                <Image source={avatarImg} style={styles.avatar} />
                <View style={styles.onlineIndicator} />
              </View>
            </View>
            
            {/* 用户名和简介 */}
            <View style={styles.userInfoCenter}>
              <Text style={styles.userName}>Aaaa</Text>
              <Text style={styles.userBio}>
                Life is always full of surprises ✨
              </Text>
              <View style={styles.locationBadge}>
                <Icon name="pin-outline" width={14} height={14} fill={colors.primary} />
                <Text style={styles.locationText}>北京</Text>
              </View>
            </View>
            
            {/* 统计数据 */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>128</Text>
                <Text style={styles.statLabel}>动态</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>2.5k</Text>
                <Text style={styles.statLabel}>粉丝</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>186</Text>
                <Text style={styles.statLabel}>关注</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Tab 栏 */}
        <View style={styles.tabContainer}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
              onPress={() => setActiveTab(tab.key)}>
              <Icon
                name={tab.icon}
                width={18}
                height={18}
                fill={activeTab === tab.key ? 'white' : colors.textSecondary}
              />
              <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 内容区域 */}
        <View style={styles.contentContainer}>
          {renderContent()}
        </View>
      </ScrollView>

      {/* Chat 浮动按钮 */}
      <TouchableOpacity
        style={styles.chatFab}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('partnerChat')}>
        {/* 脉冲动画背景 */}
        <Animated.View
          style={[
            styles.chatFabRipple,
            {transform: [{scale: pulseAnim}]},
          ]}
        />
        <Icon name="message-square-outline" width={28} height={28} fill="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};
