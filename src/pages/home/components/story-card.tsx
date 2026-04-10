import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Avatar} from '@ui-kitten/components';
import {styles} from '../styles/homeStyle';

interface StoryItem {
  id: string;
  image: ImageSourcePropType;
  avatar: ImageSourcePropType;
  title: string;
  content: string;
  author: string;
  role: string;
  authorRole: string;
}

interface StoryCardProps {
  item: StoryItem;
  onPress: () => void;
}

export const StoryCard = ({item, onPress}: StoryCardProps): React.ReactElement => (
  <TouchableOpacity activeOpacity={0.92} style={styles.storyCard} onPress={onPress}>
    <Image source={item.image} style={styles.storyImage} />
    <View style={styles.storyBody}>
      <View style={styles.storyWarmBadge}>
        <Text style={styles.storyWarmBadgeText}>{item.role}</Text>
      </View>
      <Text style={styles.storyTitle}>{item.title}</Text>
      <Text numberOfLines={3} style={styles.storyContent}>
        {item.content}
      </Text>
      <View style={styles.storyFooter}>
        <Avatar source={item.avatar} style={styles.storyAvatar} />
        <View>
          <Text style={styles.storyAuthorName}>{item.author}</Text>
          <Text style={styles.storyAuthorRole}>{item.authorRole}</Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);
