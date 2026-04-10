import React from 'react';
import {ImageSourcePropType, Text, TouchableOpacity, View} from 'react-native';
import {Avatar} from '@ui-kitten/components';
import {styles} from '../styles/homeStyle';

interface CompanionItem {
  id: string;
  avatar: ImageSourcePropType;
  name: string;
  role: string;
  requirement: string;
  tag: string;
}

interface CompanionCardProps {
  item: CompanionItem;
}

export const CompanionCard = ({item}: CompanionCardProps): React.ReactElement => (
  <TouchableOpacity activeOpacity={0.92} style={styles.companionCard}>
    <Avatar source={item.avatar} style={styles.companionAvatar} />
    <Text style={styles.companionName}>{item.name}</Text>
    <Text style={styles.companionRole}>{item.role}</Text>
    <Text numberOfLines={3} style={styles.companionRequirement}>
      {item.requirement}
    </Text>
    <View style={styles.companionFooter}>
      <View style={styles.companionTag}>
        <Text style={styles.companionTagText}>{item.tag}</Text>
      </View>
    </View>
  </TouchableOpacity>
);
