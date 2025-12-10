import {Icon} from '@ui-kitten/components';
import React from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  Text,
  Dimensions,
} from 'react-native';
import {styles} from '../styles/routeStyle';

const {width} = Dimensions.get('window');

// Mock 社区帖子数据列表
const MOCK_COMMUNITY_POSTS = [
  {
    id: 1,
    user: {
      name: 'Sarah J.',
      level: 'Explorer Lv.5',
      avatar: require('../../../../assets/Image/ChooseImg/people.png'),
    },
    content:
      'Just finished this route! The view from the Tuileries Garden is breathtaking. Highly recommend stopping by "Le Café Marly" for a coffee with a view of the Louvre pyramid.',
    images: [require('../../../../assets/Image/FoodImg/R.jpeg')],
    recommendation: {
      title: 'Le Café Marly',
      desc: 'Best view of the Louvre Pyramid • $$$',
    },
  },
  {
    id: 2,
    user: {
      name: 'Mike T.',
      level: 'Local Guide',
      avatar: require('../../../../assets/Image/ChooseImg/working-hour.png'),
    },
    content:
      'A perfect morning walk. The architecture is stunning. If you have time, visit the Musée des Arts Décoratifs nearby as well.',
    images: [
      require('../../../../assets/Image/BgImg/WechatIMG2332.jpeg'),
      require('../../../../assets/Image/BgImg/WechatIMG3145.jpeg'),
    ],
    recommendation: {
      title: 'Musée des Arts Décoratifs',
      desc: 'Design & fashion museum • $$',
    },
  },
  {
    id: 3,
    user: {
      name: 'Emma W.',
      level: 'Traveler',
      avatar: require('../../../../assets/Image/ChooseImg/friendship.png'),
    },
    content:
      'Loved the vibe of the Seine river banks. Great for a picnic after visiting the museums.',
    images: [require('../../../../assets/Image/BgImg/WechatIMG3151.jpeg')],
    recommendation: {
      title: 'Seine River Banks',
      desc: 'Perfect picnic spot • Free',
    },
  },
];

export const CommunityCard = ({setShowCommunityCard}): React.ReactElement => {
  return (
    <View style={styles.communityCardWrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.communityScrollContent}
        snapToInterval={width - 45} // CARD_WIDTH (width-60) + margin (15) = width - 45
        decelerationRate="fast"
        pagingEnabled={false}>
        {MOCK_COMMUNITY_POSTS.map(post => (
          <View key={post.id} style={styles.communityCard}>
            {/* Header */}
            <View style={styles.cardHeader}>
              <View style={styles.userInfo}>
                <Image source={post.user.avatar} style={styles.userAvatar} />
                <View>
                  <Text style={styles.userName}>{post.user.name}</Text>
                  <Text style={styles.userBadge}>{post.user.level}</Text>
                </View>
              </View>

              {/* 卡片内部的关闭按钮 */}
              <TouchableOpacity
                onPress={() => setShowCommunityCard(false)}
                style={styles.closeButton}
                hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                <Icon name="close" width={18} height={18} fill="#999" />
              </TouchableOpacity>
            </View>

            {/* Content */}
            <Text style={styles.cardContentText} numberOfLines={3}>
              {post.content}
            </Text>

            {/* Images */}
            {post.images && post.images.length > 0 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.cardImages}>
                {post.images.map((img, i) => (
                  <Image key={i} source={img} style={styles.postImage} />
                ))}
              </ScrollView>
            )}

            {/* Recommendation */}
            <View style={styles.recommendationBox}>
              <View style={styles.recommendationIcon}>
                <Icon name="star" width={16} height={16} fill="#F1C40F" />
              </View>
              <View style={styles.recommendationInfo}>
                <Text style={styles.recommendationTitle}>
                  {post.recommendation.title}
                </Text>
                <Text style={styles.recommendationDesc}>
                  {post.recommendation.desc}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
