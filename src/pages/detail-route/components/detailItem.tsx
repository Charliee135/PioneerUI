import {View, Text} from 'react-native';
import {styles} from '../styles/routeStyle';
import React from 'react';
// 详情列表项组件
export const DetailItem = ({
  item,
  isLast,
  index,
  color,
}): React.ReactElement => (
  <View style={styles.detailItemContainer}>
    {/* 左侧时间轴线 */}
    <View style={styles.timelineContainer}>
      <View style={[styles.timelineDot, {backgroundColor: color}]} />
      {!isLast && (
        <View style={[styles.timelineLine, {backgroundColor: '#e0e0e0'}]} />
      )}
    </View>
    {/* 右侧内容卡片 */}
    <View style={styles.detailContent}>
      <Text style={styles.detailTitle}>{item.name}</Text>
      <Text style={styles.detailSubtitle}>{item.description}</Text>
      <View style={styles.detailTag}>
        <Text style={styles.detailTagText}>Stop {index + 1}</Text>
      </View>
    </View>
  </View>
);
